// map.js
// Loads OSM data and displays toilets, waterways, water, and city boundary using Leaflet

// ============================================
// Step 1: Initialize the map
// ============================================

// Create a Leaflet map in the "map" div
// setView([lat, lon], zoom)
const map = L.map('map').setView([44.0806, -103.2280], 12);


// ============================================
// Step 2: Add a basemap
// ============================================

// Tile layer provides the visual background
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);


// ============================================
// Step 3: Add/Customize controls
// ============================================

// Move zoom buttons (default = topleft)
map.zoomControl.setPosition('topright');

// Add a scale bar
L.control.scale().addTo(map);


// ============================================
// Step 4: Create layer groups
// ============================================

// Layer groups allow toggling layers on/off
const lineLayer = L.layerGroup().addTo(map);
const pointLayer = L.layerGroup().addTo(map);
const polygonLayer = L.layerGroup().addTo(map);
const polygonLayer2 = L.layerGroup().addTo(map);

// UI control to toggle layers
L.control.layers(null, {
  'Toilets': pointLayer,
  'Waterways': lineLayer,
  'Water': polygonLayer,
  'Rapid City Boundary': polygonLayer2
}).addTo(map);


// ============================================
// Step 5: Load point data (Toilets)
// ============================================

fetch('data/rapid_city_toilets.geojson')
  .then(res => res.json())
  .then(data => {L.geoJSON(data, {

      // Style points as circle markers
      pointToLayer: function(feature, latlng) {
        return L.circleMarker(latlng, {
          radius: 6,
          fillColor: '#d95f02',
          color: '#ffffff',
          weight: 1,
          fillOpacity: 0.9
        });
      },



    }).addTo(pointLayer);

  })
  .catch(err => console.error('Error loading toilets:', err));


// ============================================
// Step 6: Load line data (Waterways)
// ============================================

fetch('data/rapid_city_waterways.geojson')
  .then(res => res.json())
  .then(data => {L.geoJSON(data, {

      // Style lines
      style: function(feature) {
        return {
          color: '#1b9e77',
          weight: 3
        };
      },
      // Display attributes when hovering over lines
      onEachFeature: function(feature, layer) {

        let properties = feature.properties;

        let popupContent = '';

        for (let key in properties) {
          popupContent += `<strong>${key}:</strong> ${properties[key]}<br>`;
        }

        layer.bindTooltip(popupContent);
      }  
    }).addTo(lineLayer);

  })
  .catch(err => console.error('Error loading waterways:', err));

// ============================================
// Step 7: Load polygon data (Water)
// ============================================


  fetch('data/rapid_city_water.geojson')
  .then(res => res.json())
  .then(data => {

    // Add polygon and immediately fit to its bounds
    map.fitBounds(
      L.geoJSON(data, {
        style: function() {
          return {
            color: '#2315e5',
            weight: 3,
            fill: '#2315e5',
            fillOpacity: 0.75
          };
        }
      },
      // Add popups
      onEachFeature: function(feature, layer) {
        const name = feature.properties.name || 'Water';
        layer.bindPopup(`<strong>${name}</strong>`);
      })
      .addTo(polygonLayer)
      .getBounds()
    );

  })
  .catch(err => console.error('Error loading water:', err));

// ============================================
// Step 7: Load polygon data (Boundary)
// ============================================

fetch('data/rapid_city.geojson')
  .then(res => res.json())
  .then(data => {

    // Add polygon and immediately fit to its bounds
    map.fitBounds(
      L.geoJSON(data, {
        style: function() {
          return {
            color: '#7570b3',
            weight: 3,
            fill: false
          };
        }
      })
      .addTo(polygonLayer2)
      .getBounds()
    );

  })
  .catch(err => console.error('Error loading boundary:', err));