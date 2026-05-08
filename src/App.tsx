import Map from "react-map-gl/maplibre";
import "maplibre-gl/dist/maplibre-gl.css";
import "./App.css";


function App() {
  return (
    <div className="map">
      <Map
        initialViewState={{
          longitude: 0,
          latitude: 0,
          zoom: 2,
        }}
        mapStyle="https://demotiles.maplibre.org/globe.json"
      />
    </div>
  );
}

export default App;
