import "./App.css";
import Home from "./pages/Home";
import { Routes, Route } from "react-router-dom";
import HouseBoat from "./pages/HouseBoat";
import AboutUs from "./pages/About";
import ContactUs from "./pages/ContactUs";
import ServiceOne from "./pages/Services/Service-one";
import ServiceTwo from "./pages/Services/Service-two";
import ServiceThree from "./pages/Services/Service-three";
import ServiceFour from "./pages/Services/Service-four";
import HBDetailsMain from "./pages/HouseBoatDetailMain";

function App() {
  return (
    <div className="app">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/house-boat" element={<HouseBoat />} />
        <Route path="/about-us" element={<AboutUs />} />
        <Route path="/contact-us" element={<ContactUs />} />
        {/* <Route path="/test" element={<Test />} /> */}
        <Route path="/service-one" element={<ServiceOne />} />
        <Route path="/shikkara" element={<ServiceTwo />} />
        <Route path="/canoeing" element={<ServiceThree />} />
        <Route path="/kayaking" element={<ServiceFour />} />
        <Route path="/houseboat/:data" element={<HBDetailsMain />} />
        {/* <Route path="/index" element={<Index />} /> */}
      </Routes>
    </div>
  );
}

export default App;
