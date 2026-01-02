import React from "react";
import Button from "./Button";
import { Link } from "react-router-dom";
const Navbar = () => {
  return (
    <div className="max-w-screen-lg mx-auto px-6  border-b-2 border-zinc-700">
      <div className=" flex items-center justify-between font-['satoshi']">
        <div className="flex items-center">
          <div className="h-[4em] w-[4em] flex items-center">
            <img
              className="w-[3em] h-[2em] object-cover"
              src="../Logo.png"
              alt=""
            />
            <h1 className="font-medium text-xl  ">Refocus</h1>
          </div>
          <div className="flex items-center justify-center gap-10 ml-20">
            {/* <Link to="/code">Code</Link> */}
            {/* <a download="" href="">Code</a> */}
            {["Home", "Work", "Culture", "", "News"].map((ele,index) =>
              ele.length === 0 ? (
                <span key={index} className="w-[2px] h-8 bg-zinc-700"></span>
              ) : (
                <a
                  key={index}
                  className="text-sm flex items-center gap-1"
                  href="#"
                >
                  {ele === "Work" ? (
                    <span
                      style={{ boxShadow: "0 0 0.45em #00FF19" }}
                      className="inline-block bg-green-300 w-1 h-1 box-sh rounded-full"
                    ></span>
                  ) : null}
                  {ele}
                </a>
              )
            )}
          </div>
        </div>

        <Button title="Start a Project" />
      </div>
    </div>
  );
};

export default Navbar;
