# WebGIS with Leaflet

**Student:** Rebecca Warner  
**Course:** GIST 604B – Open Source GIS  
**Module:** Module 6 - WebGIS & Full-Stack Orchestration  
**University of Arizona**  

## Project Description
This project demonstrates the development of a client-side WebGIS application using HTML, CSS, JavaScript, and Leaflet. The application displays interactive spatial data in GeoJSON format, including point, line, and polygon layers, with custom styling, feature popups, and layer controls. The completed web map is published using GitHub Pages, making it accessible through a web browser.

## Tools and Technologies
- HTML5
- CSS3
- JavaScript
- Leaflet
- GeoJSON
- Node.js
- Visual Studio Code

## What I Did
- Prepared point, line, and polygon GeoJSON datasets in WGS84 (EPSG:4326), with at least 10 features per dataset.

- Developed a Leaflet web map with a basemap, map navigation controls, and a scale bar.

- Loaded and styled multiple GeoJSON layers using JavaScript and organized them with layer groups.

- Added interactive popups displaying attribute information from spatial features.

- Updated the project’s HTML and CSS files to create the web map interface.

- Tested the application using a local development server and published the completed map using GitHub Pages.

## How to View / Run
You can explore the project files directly in this GitHub repository:

- index.html – Main webpage containing the web map.

- css/ – Stylesheets controlling the map and webpage appearance.

- js/ – JavaScript code responsible for initializing the Leaflet map, loading GeoJSON data, styling layers, and configuring interactions.

- data/ – GeoJSON datasets used in the web map.

- package.json – Project dependencies and available npm scripts.

Live Web Map: [https://r3lwarner.github.io/gist604b-webgis-leaflet-fa26/](https://r3lwarner.github.io/gist604b-webgis-leaflet-fa26/)]

The published application allows visitors to interact with the map, explore spatial layers, and view feature information through popups and layer controls.

## Repository Structure
    .
    ├── data/
    │   ├── rapid_city_toilets.geojson
    │   ├── rapid_city_waterways.geojson
    │   ├── rapid_city_water.geojson    
    │   └── rapid_city.geojson
    ├── js/
    │   └── map.js
    ├── css/
    │   └── styles.css
    ├── index.html
    ├── package.json
    ├── package-lock.json
    ├── .gitignore
    └── README.md
