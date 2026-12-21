"use strict";
// Public visitor explorer, derived from Portail Papa's shared catalogue protocol.
const roots=["https://didoun31770-ui.github.io/tourisme-mutualise/data/tourisme-index-60/jalberterie/","https://didoun31770-ui.github.io/ispagnac-demo/data/tourisme-index-60/jalberterie/"];
const labels={restaurants:"Restauration","cafes-bars":"Cafés et bars",patrimoine:"Patrimoine et culture",nature:"Nature et paysages",itineraires:"Itinéraires",sports:"Sports et aventures",baignade:"Baignade et détente",loisirs:"Loisirs",commerces:"Commerces et marchés",terroir:"Terroir",evenements:"Agenda",services:"Services pratiques",autres:"Autres"};
const colors={patrimoine:"#805538",nature:"#39754b",sports:"#c16b25",itineraires:"#76823d",baignade:"#2586ad",loisirs:"#8b589b",restaurants:"#b34c43","cafes-bars":"#96683e",commerces:"#bd8528",terroir:"#813d62",evenements:"#b64e80",services:"#526b80",hebergements:"#48558c",autres:"#777"};
const origin=[44.137673,1.897659]; // coordinates confirmed by Sylvain from Google Maps
const allowedBands=[5,10,20,30,40,50,60];
const arr=v=>Array.isArray(v)?v:[];
const fold=v=>String(v??"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
const groups=r=>arr(r.taxonomy?.groups);
const today=()=>new Date().toLocaleDateString("sv-SE",{timeZone:"Europe/Paris"});
const visibleEvent=r=>!groups(r).includes("evenements")||arr(r.periods).some(p=>typeof p.end==="string"&&p.end.slice(0,10)>=today());
const validLocation=r=>Number.isFinite(r.location?.lat)&&Number.isFinite(r.location?.lon)&&Number.isFinite(r.location?.distanceKm)&&r.location.distanceKm>=0;
function exactDistance(r){const rad=Math.PI/180,lat=r.location?.lat,lon=r.location?.lon;if(!Number.isFinite(lat)||!Number.isFinite(lon))return r;const a=Math.sin((lat-origin[0])*rad/2)**2+Math.cos(origin[0]*rad)*Math.cos(lat*rad)*Math.sin((lon-origin[1])*rad/2)**2;return {...r,location:{...r.location,distanceKm:Math.round(6371*2*Math.asin(Math.sqrt(Math.min(1,a)))*100)/100}}}
function selectRecords(records,{radius,active,query="",favorites=null,sort="near"}){
 const terms=fold(query).trim().split(/\s+/).filter(Boolean);
 return records.filter(r=>!groups(r).includes("hebergements")&&validLocation(r)&&r.location.distanceKm<=radius&&groups(r).some(g=>active.has(g))&&visibleEvent(r)&&terms.every(t=>fold(r.label).includes(t))&&(!favorites||favorites.has(r.id))).sort((a,b)=>sort==="az"?a.label.localeCompare(b.label,"fr"):sort==="far"?b.location.distanceKm-a.location.distanceKm:a.location.distanceKm-b.location.distanceKm);
}
const $=id=>document.getElementById(id);
const el=(tag,txt="",cls="")=>{const n=document.createElement(tag);n.textContent=txt;if(cls)n.className=cls;return n};
const key="jalberterie-livret:tourisme:favorites:v1";
function readFav(){try{return new Set(arr(JSON.parse(localStorage.getItem(key)||"[]")).filter(x=>typeof x==="string"))}catch{return new Set()}}
let fav=readFav(),onlyFav=false,active=new Set(Object.keys(labels).filter(g=>!["services","autres"].includes(g))),records=[],view="map",limit=40,epoch=0,detailEpoch=0,map=null,markers=null,filtered=[],manifest=null,currentRoot="",loading=false;
let cache=new Map(),observer=null;
const safeDetail=path=>typeof path==="string"&&/^details\/[a-z0-9-]+\.json$/i.test(path);
async function getJSON(url){const response=await fetch(url,{signal:AbortSignal.timeout(15000),credentials:"omit"});if(!response.ok)throw Error("HTTP "+response.status);return response.json()}
function checkManifest(m){if(!m||!Array.isArray(m.bands)||m.bands.length!==7||!m.bands.every((b,i)=>b.maxKm===allowedBands[i]&&b.file==="band-"+b.maxKm+".json"))throw Error("Manifeste invalide");return m}
let radiusFitPending=true;
function fitSelectedRadius(){
 if(!map||view!=="map"||loading||!radiusFitPending)return;
 radiusFitPending=false;
 map.stop();map.invalidateSize();
 const bounds=L.latLng(origin).toBounds(Number($("radius").value)*2000);
 for(const r of filtered)bounds.extend([r.location.lat,r.location.lon]);
 const reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
 if(reduced)map.fitBounds(bounds,{padding:[24,24],maxZoom:15,animate:false});
 else map.flyToBounds(bounds,{padding:[24,24],maxZoom:15,duration:0.85});
 drawMap();
}
async function load(){
 const token=++epoch,radius=Number($("radius").value);radiusFitPending=true;loading=true;$("retry").hidden=true;$("status").textContent="Chargement du catalogue…";$("more").hidden=true;
 for(const root of roots){try{
  const m=checkManifest(await getJSON(root+"manifest.json"));if(token!==epoch)return;
  const bands=await Promise.all(m.bands.filter(b=>b.maxKm<=Math.min(60,radius+10)).map(b=>getJSON(root+b.file)));
  if(token!==epoch)return;
  if(!bands.every(Array.isArray))throw Error("Catalogue invalide");
  records=[...new Map(bands.flat().filter(r=>r&&!groups(r).includes("hebergements")&&typeof r.id==="string"&&typeof r.label==="string"&&safeDetail(r.detail)).map(r=>[r.id,exactDistance(r)])).values()];
  if(currentRoot!==root)cache.clear();currentRoot=root;manifest=m;loading=false;
  $("freshness").textContent=m.generated?"Export du "+new Date(m.generated).toLocaleDateString("fr-FR")+".":"";
  if(root!==roots[0])$("freshness").textContent+=" Source de secours.";
  limit=40;render();try{fitSelectedRadius()}catch(e){console.warn("Cadrage automatique indisponible",e)}return;
 }catch(e){if(token!==epoch)return}}
 if(token!==epoch)return;loading=false;records=[];render();$("status").textContent="Catalogue indisponible. Les recommandations du livret restent accessibles.";$("retry").hidden=false;
}
function detailData(r){if(!safeDetail(r.detail))return Promise.reject(Error("Fiche invalide"));let k=currentRoot+r.detail;if(!cache.has(k)){const p=getJSON(k).catch(e=>{cache.delete(k);throw e});cache.set(k,p)}return cache.get(k)}
function updateFav(r){if(fav.has(r.id))fav.delete(r.id);else fav.add(r.id);try{localStorage.setItem(key,JSON.stringify([...fav]))}catch{}if(onlyFav)render();else document.querySelectorAll("[data-fav]").forEach(b=>{if(b.dataset.fav===r.id)paintHeart(b,r)});if(map&&view==="map")drawMap()}
function paintHeart(b,r){b.textContent=fav.has(r.id)?"♥":"♡";b.setAttribute("aria-pressed",String(fav.has(r.id)));b.setAttribute("aria-label",(fav.has(r.id)?"Retirer des":"Ajouter aux")+" favoris : "+r.label)}
function heart(r){const b=el("button","","heart");b.type="button";b.dataset.fav=r.id;paintHeart(b,r);b.onclick=()=>updateFav(r);return b}
function mountPhoto(box,r){detailData(r).then(d=>{if(box.isConnected&&d.normalized&&window.TourismGallery)TourismGallery.mountThumbnail(box,d.normalized,r.label)}).catch(()=>{if(box.isConnected)box.textContent="Photo indisponible"})}
function card(r){const c=el("article","","card"),b=el("button","","open"),thumb=el("span","Photo en attente","thumb"),info=el("span","","info");info.append(el("strong",r.label),el("small",groups(r).map(g=>labels[g]||g).join(" · ")),el("small",r.location.distanceKm+" km à vol d’oiseau"));b.append(thumb,info);b.onclick=()=>openDetail(r);c.append(b,heart(r));if(observer){thumb._record=r;observer.observe(thumb)}else mountPhoto(thumb,r);return c}
function render(){
 filtered=selectRecords(records,{radius:Number($("radius").value),active,query:$("query").value,favorites:onlyFav?fav:null,sort:$("sort").value});
 if(!loading)$("status").textContent=filtered.length.toLocaleString("fr-FR")+" résultat(s)";
 $("categories").textContent="Catégories ("+active.size+")";$("favorites").setAttribute("aria-pressed",String(onlyFav));$("map").hidden=view!=="map";$("results").hidden=view==="map";$("sort").hidden=view==="map";$("more").hidden=view==="map"||filtered.length<=limit;
 document.querySelectorAll("[data-view]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.view===view)));
 if(view==="map"){if(observer)observer.disconnect();$("results").replaceChildren();drawMap();return}
 if(observer)observer.disconnect();observer="IntersectionObserver" in window?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){observer.unobserve(e.target);mountPhoto(e.target,e.target._record)}}),{rootMargin:"150px"}):null;
 $("results").className=view==="grid"?"resultgrid":"resultlist";$("results").replaceChildren(...filtered.slice(0,limit).map(card));if(!filtered.length)$("results").append(el("p","Aucun lieu correspondant aux filtres."));
}
function setView(v){view=v;limit=40;render();fitSelectedRadius();}
function drawMap(){
 if(!window.L){$("map").textContent="Carte indisponible. Utilisez la mosaïque ou la liste.";return}
 if(!map){map=L.map("map").setView(origin,10);L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:19,attribution:"© OpenStreetMap contributors"}).addTo(map);markers=L.layerGroup().addTo(map);map.on("zoomend",drawMap);const control=L.control({position:"bottomright"});control.onAdd=()=>{const b=el("button","","origin-recenter");b.type="button";b.title="Recentrer sur le Domaine de la Jalberterie";b.setAttribute("aria-label",b.title);const img=el("img");img.src="assets/icons/recenter.svg";img.alt="";b.append(img);L.DomEvent.disableClickPropagation(b);L.DomEvent.disableScrollPropagation(b);b.onclick=()=>map.setView(origin,14);return b};control.addTo(map);const gps=L.control({position:"bottomright"});let userMarker=null;gps.onAdd=()=>{const b=el("button","","origin-recenter");b.type="button";b.title="Recentrer sur ma position";b.setAttribute("aria-label",b.title);const img=el("img");img.src="assets/icons/my-position.svg";img.alt="";b.append(img);L.DomEvent.disableClickPropagation(b);L.DomEvent.disableScrollPropagation(b);b.onclick=()=>{if(!navigator.geolocation){alert("Géolocalisation indisponible sur cet appareil.");return}b.disabled=true;b.setAttribute("aria-busy","true");const done=()=>{b.disabled=false;b.removeAttribute("aria-busy")};navigator.geolocation.getCurrentPosition(p=>{done();const coords=[p.coords.latitude,p.coords.longitude];if(userMarker)userMarker.remove();userMarker=L.circleMarker(coords,{radius:8,color:"#fff",weight:3,fillColor:"#2563eb",fillOpacity:1}).addTo(map).bindTooltip("Ma position");map.setView(coords,14)},e=>{done();alert(e.code===1?"Autorise la localisation dans les paramètres du navigateur.": "Position indisponible. Réessaie dans quelques instants.")},{enableHighAccuracy:true,timeout:12000,maximumAge:30000})};return b};gps.addTo(map);L.circleMarker(origin,{radius:8,color:"#172e33",fillColor:"#d8dfad",fillOpacity:1}).addTo(map).bindTooltip("La Jalberterie — secteur de départ")}
 if(view!=="map")return;
 markers.clearLayers();requestAnimationFrame(()=>map.invalidateSize());
 const zoom=map.getZoom(),buckets=new Map(),size=64;
 for(const r of filtered){const p=r.location,xy=map.project([p.lat,p.lon],zoom),k=zoom>=17?r.id:Math.floor(xy.x/size)+":"+Math.floor(xy.y/size);if(!buckets.has(k))buckets.set(k,[]);buckets.get(k).push(r)}
 const symbols={patrimoine:"🏛",nature:"🌳",sports:"🚴",itineraires:"🥾",baignade:"🏊",loisirs:"🎯",restaurants:"🍴","cafes-bars":"☕",commerces:"🛍",terroir:"🍇",evenements:"📅",services:"ℹ",hebergements:"🏠",autres:"•"};
 for(const rows of buckets.values()){
 const r=rows[0],p=r.location,g=groups(r)[0],multi=rows.length>1;
 const center=multi?[rows.reduce((s,x)=>s+x.location.lat,0)/rows.length,rows.reduce((s,x)=>s+x.location.lon,0)/rows.length]:[p.lat,p.lon];
 const pin=el("span",multi?String(rows.length):symbols[g]||"•",multi?"tourism-cluster":"tourism-pin");pin.style.backgroundColor=multi?"#172e33":colors[g]||"#777";
 const marker=L.marker(center,{icon:L.divIcon({className:"tourism-marker",html:pin,iconSize:multi?[36,36]:[28,28],iconAnchor:multi?[18,18]:[14,14]})}).addTo(markers);
 if(multi)marker.on("click",()=>map.setView(center,Math.min(17,zoom+2)));else{marker.bindTooltip(el("span",r.label));marker.on("click",()=>openDetail(r))}
 }
}
function link(text,url){const a=el("a",text);a.href=url;a.target="_blank";a.rel="noopener noreferrer";return a}
function web(v){try{const u=new URL(v);return ["https:","http:"].includes(u.protocol)?u.href:null}catch{return null}}

// Routing preview: fixed catalogue origin, never visitor GPS.
const roadCache=new Map(),roadTTL=30*86400000;
async function roadEstimate(coords){
 const key="jalberterie:road:v1:"+origin.join(",")+":"+coords.join(",");
 let saved=roadCache.get(key);try{saved=saved||JSON.parse(localStorage.getItem(key)||"null")}catch{}
 if(saved&&Date.now()-saved.at<roadTTL&&Number.isFinite(saved.km)&&Number.isFinite(saved.min))return saved;
 const points=[origin,coords].map(p=>p.slice().reverse().join(",")).join(";");
 const response=await fetch("https://routing.openstreetmap.de/routed-car/route/v1/driving/"+points+"?overview=false&steps=false",{signal:AbortSignal.timeout(8000),credentials:"omit",referrerPolicy:"no-referrer"});
 if(!response.ok)throw Error("Route unavailable");
 const data=await response.json(),r=data.routes?.[0];
 if(data.code!=="Ok"||!r||!Number.isFinite(r.distance)||!Number.isFinite(r.duration)||r.distance<0||r.duration<0)throw Error("Route unavailable");
 const result={km:r.distance/1000,min:Math.round(r.duration/60),at:Date.now()};roadCache.set(key,result);try{localStorage.setItem(key,JSON.stringify(result))}catch{}return result;
}
function mountRoad(body,r,token){
 const box=el("div","","road-estimate"),status=el("p","Distance routière : calcul en cours…");status.setAttribute("role","status");box.append(status,el("small","Depuis le Domaine de la Jalberterie. Estimation hors trafic · OpenStreetMap / FOSSGIS."));body.append(box);
 roadEstimate([r.location.lat,r.location.lon]).then(v=>{if(token===detailEpoch&&box.isConnected)status.textContent="En voiture : "+v.km.toLocaleString("fr-FR",{maximumFractionDigits:1})+" km · "+v.min+" min environ"}).catch(()=>{if(token===detailEpoch&&box.isConnected)status.textContent="Distance routière indisponible."});
}

function detailIcon(node,key,label){const img=el("img");img.width=36;img.height=36;img.style.cssText="width:36px;height:36px;max-width:36px;flex:none;object-fit:contain;";img.src="assets/icons/"+key+".svg";img.alt="";node.replaceChildren(img,el("span",label));return node}
function paintDetailFavorite(b,r){b.replaceChildren(el("span",fav.has(r.id)?"♥":"♡","papa-heart-symbol"),el("span","Favoris"));b.setAttribute("aria-pressed",String(fav.has(r.id)))}
async function openDetail(r){
 const token=++detailEpoch,d=$("detail"),body=$("body");body.replaceChildren(el("h2",r.label),el("p","Chargement de la fiche…"));if(!d.open)d.showModal();d.scrollTop=0;
 try{const data=await detailData(r);if(token!==detailEpoch||!d.open)return;const f=data.normalized;if(!f)throw Error("Fiche indisponible");
 body.replaceChildren(el("h2",r.label),el("p",groups(r).map(g=>labels[g]||g).join(" · ")),el("p",r.location.distanceKm.toLocaleString("fr-FR")+" km à vol d’oiseau"));
 mountRoad(body,r,token);
 const actions=el("div","","actions detail-actions");actions.style.cssText="display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);gap:2px;align-items:start;";const coords=[r.location.lat,r.location.lon],loc=el("button","Localiser"),share=el("button","Partager");
 loc.onclick=()=>{d.close();setView("map");if(map)map.setView(coords,15)};
 share.onclick=async()=>{const u=new URL(location.href);u.searchParams.set("fiche",r.id);try{if(navigator.share)await navigator.share({title:r.label,url:u.href});else{await navigator.clipboard.writeText(u.href);share.lastChild.textContent="Copié"}}catch{}};
 const fbtn=el("button");paintDetailFavorite(fbtn,r);fbtn.onclick=()=>{updateFav(r);paintDetailFavorite(fbtn,r)};
 actions.append(fbtn,detailIcon(link("Itinéraire","https://www.google.com/maps/dir/?api=1&destination="+encodeURIComponent(coords.join(","))),"navigation","Itinéraire"),detailIcon(loc,"location","Localiser"));
 const phones=arr(f.phones).filter(x=>typeof x==="string"&&/^[+\d\s().-]+$/.test(x)).slice(0,3);if(phones.length===1)actions.append(detailIcon(link("Appeler","tel:"+phones[0].replace(/[^+\d]/g,"")),"phone","Appeler"));else if(phones.length>1){const call=detailIcon(el("button"),"phone","Appeler"),choices=el("section","","phone-choices");choices.hidden=true;for(const p of phones)choices.append(link(p,"tel:"+p.replace(/[^+\d]/g,"")));call.onclick=()=>{choices.hidden=!choices.hidden};actions.append(call);body.append(choices)}
 const sites=arr(f.websites).map(web).filter(Boolean);if(sites.length)actions.append(detailIcon(link("Site web",sites[0]),"globe","Site web"));
 actions.append(detailIcon(share,"share","Partager"));for(const b of actions.children)b.style.cssText="display:flex;flex-direction:column;align-items:center;justify-content:flex-start;gap:4px;min-width:0;width:100%;padding:3px 0;margin:0;border:0;background:transparent;font:500 11px/1.1 system-ui;white-space:nowrap;";body.insertBefore(actions,body.children[1]);body.append(el("p",f.description||f.shortDescription||"Description indisponible"));
 for(const a of arr(f.addresses))body.append(el("p",[...arr(a.streetAddress),a.postalCode,a.addressLocality].filter(Boolean).join(" ")));
 body.append(el("small","Source : DATAtourisme"));if(window.TourismGallery)TourismGallery.mount(body,f,r.label);
 }catch{if(token===detailEpoch&&d.open)body.append(el("p","Fiche détaillée indisponible."))}
}
function init(){
 const list=$("categoryList");for(const [g,name] of Object.entries(labels)){const l=el("label"),c=el("input");c.type="checkbox";c.value=g;c.checked=active.has(g);l.append(c,document.createTextNode(name));list.append(l)}
 $("categories").onclick=()=>{for(const c of list.querySelectorAll("input"))c.checked=active.has(c.value);$("categoryDialog").showModal()};
 $("all").onclick=()=>list.querySelectorAll("input").forEach(c=>c.checked=true);$("none").onclick=()=>list.querySelectorAll("input").forEach(c=>c.checked=false);
 $("categoryDone").onclick=()=>{active=new Set([...list.querySelectorAll("input:checked")].map(c=>c.value));$("categoryDialog").close();limit=40;render()};
 $("searchToggle").onclick=()=>{const p=$("searchPanel");p.hidden=!p.hidden;$("searchToggle").setAttribute("aria-expanded",String(!p.hidden));if(!p.hidden)$("query").focus()};
 $("query").oninput=()=>{limit=40;render()};$("sort").onchange=()=>{limit=40;render()};$("radius").onchange=load;
 $("favorites").onclick=()=>{onlyFav=!onlyFav;limit=40;render()};$("more").onclick=()=>{limit+=40;render()};$("retry").onclick=load;
 document.querySelectorAll("[data-view]").forEach(b=>b.onclick=()=>setView(b.dataset.view));$("close").onclick=()=>$("detail").close();$("detail").addEventListener("close",()=>detailEpoch++);
 const fiche=new URLSearchParams(location.search).get("fiche");if(fiche)$("radius").value="60";load().then(()=>{if(fiche){const r=records.find(r=>r.id===fiche);if(r)openDetail(r)}});
}
if(typeof document!=="undefined")init();