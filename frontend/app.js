/* ALERTA SANTIAGO - MVP 0.1
   Las zonas son ficticias. No representan riesgo delictual real. */
const map = L.map("map").setView([-33.4489, -70.6693], 12);
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 19,
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);

const demoZones = [
  {name:"Zona de prueba A",lat:-33.4489,lng:-70.6693,radius:450,description:"Perímetro ficticio para probar las alertas."},
  {name:"Zona de prueba B",lat:-33.5160,lng:-70.6000,radius:350,description:"Perímetro ficticio para probar las alertas."},
  {name:"Zona de prueba C",lat:-33.4140,lng:-70.5850,radius:300,description:"Perímetro ficticio para probar las alertas."}
];
const zoneLayers = demoZones.map(zone => {
  const circle = L.circle([zone.lat,zone.lng],{
    radius:zone.radius,color:"#b77912",weight:2,fillColor:"#e8b64d",fillOpacity:.22
  }).addTo(map);
  circle.bindPopup('<strong>'+zone.name+'</strong><br>'+zone.description+'<br><em>Dato demostrativo; no indica criminalidad.</em>');
  return {...zone,layer:circle};
});

let userMarker = null;
let watchId = null;
let previousStates = new Map();
const alertBox = document.getElementById("alert-box");
const gpsStatus = document.getElementById("gps-status");
const distanceInput = document.getElementById("distance");
const distanceValue = document.getElementById("distance-value");
distanceInput.addEventListener("input",()=>distanceValue.value=distanceInput.value+" m");

function setAlert(message,type="neutral"){
  alertBox.className="alert-box "+type;
  alertBox.textContent=message;
}
function distanceMeters(aLat,aLng,bLat,bLng){
  const R=6371000,rad=x=>x*Math.PI/180;
  const dLat=rad(bLat-aLat),dLng=rad(bLng-aLng);
  const h=Math.sin(dLat/2)**2+Math.cos(rad(aLat))*Math.cos(rad(bLat))*Math.sin(dLng/2)**2;
  return 2*R*Math.asin(Math.sqrt(h));
}
function evaluatePosition(lat,lng){
  const threshold=Number(distanceInput.value);
  let nearest=null;
  for(const zone of zoneLayers){
    const distance=distanceMeters(lat,lng,zone.lat,zone.lng);
    const inside=distance<=zone.radius;
    const approaching=!inside && distance-zone.radius<=threshold;
    const state=inside?"inside":approaching?"approaching":"outside";
    const old=previousStates.get(zone.name)||"outside";
    if(state!==old){
      if(inside && old!=="inside" && document.getElementById("entry-toggle").checked){
        setAlert("Has ingresado en "+zone.name+". Es una zona ficticia de demostración, no un indicador real de peligro.","danger");
      }else if(approaching && old==="outside" && document.getElementById("approach-toggle").checked){
        setAlert("Te aproximas a "+zone.name+". Perímetro ficticio de prueba; no representa riesgo real.","warning");
      }
      previousStates.set(zone.name,state);
    }
    if(!nearest || distance<nearest.distance) nearest={zone,distance,state};
  }
  return nearest;
}
function onPosition(position){
  const {latitude,longitude,accuracy}=position.coords;
  const point=[latitude,longitude];
  if(!userMarker){
    userMarker=L.circleMarker(point,{radius:8,color:"#fff",weight:3,fillColor:"#087e8b",fillOpacity:1}).addTo(map).bindPopup("Tu ubicación aproximada");
    map.setView(point,15);
  }else userMarker.setLatLng(point);
  gpsStatus.textContent="GPS activo · precisión ±"+Math.round(accuracy)+" m";
  const nearest=evaluatePosition(latitude,longitude);
  if(nearest && nearest.state==="outside"){
    setAlert("Ubicación activa. Zona de prueba más cercana: "+nearest.zone.name+" a "+Math.round(nearest.distance)+" m. No hay datos reales de riesgo.","neutral");
  }
}
function onLocationError(error){
  const messages={1:"Permiso de ubicación denegado. Autoriza el GPS en el navegador.",2:"No fue posible determinar tu ubicación.",3:"La solicitud de ubicación agotó el tiempo."};
  gpsStatus.textContent="GPS no disponible";
  setAlert(messages[error.code]||"Error al obtener ubicación.","warning");
}
document.getElementById("locate-btn").addEventListener("click",()=>{
  if(!("geolocation" in navigator)){
    setAlert("Este navegador no admite geolocalización.","warning");return;
  }
  if(watchId!==null) navigator.geolocation.clearWatch(watchId);
  gpsStatus.textContent="Solicitando ubicación…";
  setAlert("Esperando permiso y señal GPS…");
  watchId=navigator.geolocation.watchPosition(onPosition,onLocationError,{
    enableHighAccuracy:true,maximumAge:5000,timeout:15000
  });
});
if("serviceWorker" in navigator && location.protocol.startsWith("http")){
  window.addEventListener("load",()=>navigator.serviceWorker.register("service-worker.js").catch(()=>{}));
}
