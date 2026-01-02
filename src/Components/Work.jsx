import React, { useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
const Work = () => {
  const [images, setImages] = useState([
    {
      url: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8YXJ0fGVufDB8fDB8fHww",
      top: "50%",
      left: "50%",
      isActive: false,
    },
    {
      url: "https://images.unsplash.com/photo-1577084381380-3b9ea4153664?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGFydHxlbnwwfHwwfHx8MA%3D%3D",
      top: "56%",
      left: "44%",
      isActive: false,
    },
    {
      url: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDF8fHxlbnwwfHx8fHw%3D",
      top: "45%",
      left: "56% ",
      isActive: false,
    },
    {
      url: "https://images.unsplash.com/photo-1580715911279-6bc35abc2e4e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDEzfHx8ZW58MHx8fHx8",
      top: "60%",
      left: "53%",
      isActive: false,
    },
    {
      url: "https://images.unsplash.com/photo-1585157603209-378be66bede1?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDE2fHx8ZW58MHx8fHx8",
      top: "43%",
      left: "40%",
      isActive: false,
    },
    {
      url: "https://images.unsplash.com/photo-1577083165350-16c9f88b4a25?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDI1fHx8ZW58MHx8fHx8",
      top: "65%",
      left: "55%",
      isActive: false,
    },
  ]);

  const { scrollYProgress } = useScroll();

  // useMotionValueEvent(scrollYProgress, "change", (latest) => {
  //   showHideImage(Math.floor(latest * 100));
  // });

  scrollYProgress.on("change", (data) => {
    
    function showHideImage(arr) {
      
      setImages((prev) =>
        prev.map((item, index) =>
          
          arr.indexOf(index) === -1
            ? { ...item, isActive: false }
            : { ...item, isActive: true }
        )
      );
    }
    switch (Math.floor(data * 100)) {
      case 1:
        showHideImage([]);
        break;
      case 2:
        showHideImage([0]);
        break;
      case 3:
        showHideImage([0, 1]);
        break;
      case 4:
        showHideImage([0, 1, 2]);
        break;
      case 5:
        showHideImage([0, 1, 2, 3]);
        break;
      case 7:
        showHideImage([0, 1, 2, 3, 4]);
        break;
      case 9:
        showHideImage([0, 1, 2, 3, 4, 5]);
        break;
    }
  });

  return (
    <div className="w-full ">
      <div className="max-w-screen-xl mx-auto relative">
        <h1 className="text-[30vw] select-none text-center font-medium tracking-tight leading-none">
          work
        </h1>
        <div className="absolute w-full h-full top-0 left-0 ">
          {images.map(
            (ele, index) =>
              ele.isActive && (
                <img
                  key={index}
                  className="absolute w-60 h-60 rounded-lg -translate-x-[50%] -translate-y-[50%]"
                  style={{ top: ele.top, left: ele.left }}
                  src={ele.url}
                  alt=""
                />
              )
          )}
        </div>
      </div>
    </div>
  );
};

export default Work;
