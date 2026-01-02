import React from "react";
import { Routes, Route } from "react-router-dom";
import CardDetail from "../Components/CardDetail";
import App from "../App";
const Routing = () => {
  return (
    <div>
      <Routes>
        {/* <Route path="/" element={<App />}></Route> */}
        <Route path="/carddetail" element={<CardDetail />}></Route>
        {/* <Route  path="/Collection/all" element={<CardDetail />}></Route> */}
        {/* <Route path="/user" element={<User />}></Route> */}
        {/* <Redirect exact to="/" element={<App/>}></Redirect> */}
      </Routes>
    </div>
  );
};

export default Routing;
