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
          fillColor: '#ffffff',
          color: '#000000',
          weight: 3,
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
          color: '#00b7ff',
          weight: 3
        };
      },

      // Add tooltips
        onEachFeature: function(feature, layer) {
          const name = feature.properties.name || 'Unnamed';
          const fclass = feature.properties.fclass || 'Unknown';

  layer.bindTooltip(
    `<strong>Name:</strong> ${name}<br>
     <strong>Feature Class:</strong> ${fclass}`
  );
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
            const name = feature.properties.name || 'Unnamed';
            const fclass = feature.properties.fclass || 'Unknown';

            layer.bindTooltip(
                `<strong>Name:</strong> ${name}<br>
                 <strong>Feature Class:</strong> ${fclass}`
            );
        }
    }).addTo(polygonLayer)
    .getBounds()
    );

  })
  .catch(err => console.error('Error loading water:', err));

// ============================================
// Step 8: Load polygon data (Boundary)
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

// ============================================
// Step 9: Add map legend
// ============================================


const legend = L.control({ position: 'bottomright' });

legend.onAdd = function(map) {

  const div = L.DomUtil.create('div', 'legend');

  div.innerHTML = `
    <h4>Map Legend</h4>

    <div>
      <span style="background: #ffffff; border: 3px solid #000000;
      border-radius: 50%; width: 10px; height: 10px;
      display: inline-block; margin-right: 8px;"></span>
      Toilets
    </div>

    <div>
      <span style="background: #00b7ff; width: 20px;
      height: 3px; display: inline-block;
      margin-right: 8px; vertical-align: middle;"></span>
      Waterways
    </div>

    <div>
      <span style="background: #776eea; border: 2px solid #1100ff;width: 20px;
      height: 12px; display: inline-block;
      margin-right: 8px; vertical-align: middle;
      opacity: 0.6;"></span>
      Water
    </div>

    <div>
      <span style="background: #d81cc2; width: 20px;
      height: 3px; display: inline-block;
      margin-right: 8px; vertical-align: middle;"></span>
      Rapid City Boundary
    </div>
  `;

  return div;
};

legend.addTo(map);