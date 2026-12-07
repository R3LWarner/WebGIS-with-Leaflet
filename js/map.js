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
          fillColor: '#282828',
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
          color: '#003cff',
          weight: 3
        };
      },

      // Add tooltips
      onEachFeature: function(feature, layer) {
        const name = feature.properties.name || 'Waterway';
        layer.bindTooltip(`<strong>${name}</strong>`);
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
            color: '#1100ff',
            weight: 2,
            fill: '#776eea',
            fillOpacity: 0.25
          };
        },
      // Add popups
        onEachFeature: function(feature, layer) {
            console.log(feature.properties);
            layer.bindTooltip('Waterway');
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
            color: '#d81cc2',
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