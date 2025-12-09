import maplibregl from "maplibre-gl";
import { playBeep } from './tonejs.js'; 

/* les villes que jai choisi en liens avec les films predator ou ils on ete */ 
const predatorLocations = [
  { name: "Los Angeles", coords: [-118.2437, 34.0522] },
  { name: "New York", coords: [-74.0060, 40.7128] },
  { name: "Jungle, Guatemala", coords: [-90.2308, 14.6349] },
  { name: "San Diego", coords: [-117.1611, 32.7157] }
];

/*la map */
const map = new maplibregl.Map({
  container: 'map',
  style: 'https://demotiles.maplibre.org/style.json',
  center: [-74.0060, 40.7128],
  zoom: 3
});

map.addControl(new maplibregl.NavigationControl(), 'top-left');

/* la partie thermal*/
let thermalActive = false;

/* pour changer la couleur de la map*/
function applyMapColors(thermal = false) {
  const layers = map.getStyle().layers;
  layers.forEach(layer => {
    if (layer.type === 'line') {
      map.setPaintProperty(layer.id, 'line-color', thermal ? '#00ff00' : '#ff0033'); // vert ou rouge
      map.setPaintProperty(layer.id, 'line-width', 1.5);
    } else if (layer.type === 'fill') {
      map.setPaintProperty(layer.id, 'fill-color', thermal ? '#330000' : '#000000'); // foncé ou noir
    } else if (layer.type === 'symbol') {
      map.setPaintProperty(layer.id, 'text-color', thermal ? '#ffff00' : '#00ffff'); // texte jaune ou cyan
      map.setPaintProperty(layer.id, 'icon-color', thermal ? '#ffff00' : '#00ffff'); // icone jaune ou cyan
    }
  });
}

/* applique la couleur quand la map change*/
map.on('load', () => {
  applyMapColors();
});

/* ce qui nous fais centrer aux villes*/
export function goToCity(name) {
  const city = predatorLocations.find(loc => loc.name === name);
  if (city) {
    map.flyTo({
      center: city.coords,
      zoom: 8,
      speed: 0.9,
      curve: 1
    });

    playBeep();
  }
}

/* le bouton thermal*/
const btnThermal = document.getElementById('btn-beep');

btnThermal.addEventListener('click', () => {
  thermalActive = !thermalActive;  // inverse l'état
  applyMapColors(thermalActive);   // applique les nouvelles couleurs
});
