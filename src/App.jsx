import "./App.css";
import GallerySection from "./components/GallerySection";
import HighlightsSlider from "./components/HighlightsSlider.jsx";
import LateNightSection from "./components/LateNightSection";
import ScrollCategory from "./components/ScrollCategory";
import TeamBanner from "./components/TeamBanner.jsx";
import TeamSlider from "./components/TeamSlider.jsx";

function App() {
  // I have combined all the sections here for Component seggregation
  return (
    <div>
      <ScrollCategory />
      <GallerySection />
      <LateNightSection />
      <TeamSlider />
      <HighlightsSlider/>
      <TeamBanner/>
    </div>
  );
}

export default App;
