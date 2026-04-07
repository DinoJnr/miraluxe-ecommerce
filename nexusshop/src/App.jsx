import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import MiraLuxeHome from "./Component/Screen/MiraLuxeHome";
import MiraLuxeAbout from "./Component/Screen/MiraLuxeAbout";
import Miraluxecontact from "./Component/Screen/Miraluxecontact";
import Miraluxeshop from "./Component/Screen/Miraluxeshop";
import Miraluxeproductdetail from "./Component/Screen/Miraluxeproductdetail";
import Miraluxefavorites from "./Component/Screen/Miraluxefavorites";
import Miraluxecart from "./Component/Screen/Miraluxecart";
import Miraluxecheckout from "./Component/Screen/Miraluxecheckout";
// import Miraluxeheader from "./Component/Screen/Miraluxeheader";

function App() {
  const [count, setCount] = useState(0);
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<MiraLuxeHome></MiraLuxeHome>}></Route>
          <Route
            path="/miraluxe/aboutus"
            element={<MiraLuxeAbout></MiraLuxeAbout>}
          ></Route>
          <Route
            path="/miraluxe/contact"
            element={<Miraluxecontact></Miraluxecontact>}
          ></Route>
          <Route
            path="/miraluxe/collection"
            element={<Miraluxeshop></Miraluxeshop>}
          ></Route>
          <Route
            path="/miraluxe/productdetails"
            element={<Miraluxeproductdetail></Miraluxeproductdetail>}
          ></Route>
          <Route
            path="/miraluxe/favorite"
            element={<Miraluxefavorites></Miraluxefavorites>}
          ></Route>
          <Route
            path="/miraluxe/cart"
            element={<Miraluxecart></Miraluxecart>}
          ></Route>
          <Route
            path="/miraluxe/checkout"
            element={<Miraluxecheckout></Miraluxecheckout>}
          ></Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
