// import "../App.css";
// import Navbar from "./Components/Navbar";
// import Slider from "./Slider";
import Slider from "./Slider";
import Timebar from "./Timebar";
import Product from "./Product";
import People from "./People";
import Brand from "./Brand";
import Story from "./Story";
import Secondstory from "./Secondstory";
import SecondBrand from "./SecondBrand";
import Video from "./Video";
import Subscribe from "./Subscribe";
import Newses from "./Newses";
import Footer from "./Footer";
import Cards from "./Cards";
import BottumToUp from "./BottumToUp";
import { Routes, Route } from "react-router-dom";
import CardDetail from "./CardDetail";
import Collection from "./Collection";
import LocomotiveScroll from "locomotive-scroll";
import CollectionAll from "./CollectionAll";
import { useState } from "react";
import { useScroll } from "motion/react";
import { useEffect } from "react";
// import User from "./user";
// import Cart from "./Cart";
// import Slider from "./Slider";
const Home = () => {
  return (
    // <div className="app">
    <div>
      <Slider />
      <Timebar />
      <Product />
      <Cards title="PEOPLE PICK" />
      <Brand />
      <Story />
      <Secondstory />
      <h1 className="text-center opacity-70 tracking-[0.2em] mt-9">
        LET'S PROUDLY
      </h1>
      <SecondBrand />
      <People title="NEW ARRIVALS" className="mt-0" />
      <Video />
      <Subscribe />
      <Newses />
      {/* <Footer />
        <BottumToUp scrollvalue={scrollValue} scrollToTop={scrollToTop} /> */}
    </div>
    // </div>
  );
};

export default Home;
