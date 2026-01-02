import React, { useState } from "react";
import Product from "./Product";
import { motion } from "motion/react";
const Products = () => {
  const products = [
    {
      title: "Arquitel",
      discription:
        "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ducimus accusamus quaerat corrupti perspiciatis. Dolore, consectetur. Totam corrupti animi ad reprehenderit perspiciatis autem? Quae.",
      live: true,
      case: false,
    },
    {
      title: "TTR",
      discription:
        "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ducimus accusamus quaerat corrupti perspiciatis. Dolore, consectetur. Totam corrupti animi ad reprehenderit perspiciatis autem? Quae.",
      live: true,
      case: false,
    },
    {
      title: "Yahoo!",
      discription:
        "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ducimus accusamus quaerat corrupti perspiciatis. Dolore, consectetur. Totam corrupti animi ad reprehenderit perspiciatis autem? Quae.",
      live: true,
      case: true,
    },
    {
      title: "YIR 2022",
      discription:
        "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ducimus accusamus quaerat corrupti perspiciatis. Dolore, consectetur. Totam corrupti animi ad reprehenderit perspiciatis autem? Quae.",
      live: true,
      case: false,
    },
  ];

  const [pos, setPos] = useState(0);
  const mover = (val) => {
    setPos(val * 18);
  };

  return (
    <div className="relative mt-10">
      {products.map((item, index) => (
        <Product props={item} key={index} mover={mover} count={index} />
      ))}
      <div className="absolute w-full h-full top-0  pointer-events-none ">
        <motion.div
          initial={{ y: pos, x: "-50%" }}
          animate={{ y: pos + `rem` }}
          transition={{ ease: [0.76, 0, 0.24, 1], duration: 0.6 }}
          className="window w-[20rem]  h-[18rem]  left-[45%] absolute overflow-hidden "
        >
          <motion.div
            animate={{ y: -pos + `rem` }}
            transition={{ ease: [0.76, 0, 0.24, 1], duration: 0.5 }}
            className="w-full h-full rounded-xl overflow-hidden "
          >
            <video
              src="../1.mp4"
              className="h-full w-full object-cover "
              loop
              muted
              autoPlay
            ></video>
          </motion.div>
          <motion.div
            animate={{ y: -pos + `rem` }}
            transition={{ ease: [0.76, 0, 0.24, 1], duration: 0.5 }}
            className="w-full h-full rounded-xl overflow-hidden"
          >
            <video
              src="../2.mp4"
              className="h-full w-full object-cover"
              loop
              muted
              autoPlay
            ></video>
          </motion.div>
          <motion.div
            animate={{ y: -pos + `rem` }}
            transition={{ ease: [0.76, 0, 0.24, 1], duration: 0.5 }}
            className="w-full h-full rounded-xl overflow-hidden"
          >
            <video
              src="../3.mp4"
              className="h-full w-full object-cover"
              loop
              muted
              autoPlay
            ></video>
          </motion.div>
          <motion.div
            animate={{ y: -pos + `rem` }}
            transition={{ ease: [0.76, 0, 0.24, 1], duration: 0.5 }}
            className="w-full h-full rounded-xl overflow-hidden"
          >
            <video
              src="../4.mp4"
              className="h-full w-full object-cover"
              loop
              muted
              autoPlay
            ></video>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default Products;
