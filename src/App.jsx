import React from "react";
import Navbar from "./Components/Navbar";
import Work from "./Components/Work";
import Stripes from "./Components/Stripes.jsx";
import Products from "./Components/Products.jsx";
import Marquess from "./Components/Marquess.jsx";
import Cards from "./Components/Cards.jsx";
import Footer from "./Components/Footer.jsx";
import LocomotiveScroll from "locomotive-scroll";
import { BrowserRouter,Route,Routes } from "react-router-dom";
import Code from "./Components/Code.jsx";

const App = () => {
  const locomotiveScroll = new LocomotiveScroll();

  return (
    <div className="h-fit w-full bg-zinc-900 text-white">
      <Navbar />
      <Work />
      <Stripes />
      <Products />
      <Marquess />
      <Cards />
      <Footer />
      <Routes>
        <Route path="/code" element={<Code />}></Route>
      </Routes>
      {/* <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path="/create" element={<Create />}></Route>
        <Route path="/detail/:id" element={<Detail />}></Route>
        <Route path="/edit/:id" element={<Edit />}></Route>
      </Routes> */}
    </div>
  );
};

export default App;
