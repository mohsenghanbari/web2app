import Demo from "./components/Demo";
import Feature from "./components/Feature";
import HeroSection from "./components/HeroSection";
import Plan from "./components/Plan";

function App() {
  return (
    <>
      <HeroSection />
      <Demo />
      <Plan />
      <Feature />
      <div className="h-12"></div>
    </>
  );
}

export default App;