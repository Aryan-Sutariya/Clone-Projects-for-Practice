import React, { useContext } from "react";

const CollectionCard = ({ item }) => {
  return (
    <div className="w-fit">
      <div className="w-[27rem] h-[34rem] overflow-hidden">
        <img
          className="w-full h-full object-container object-cover hover:scale-125 ease-in duration-[4s]"
          src={item.image}
          alt=""
        />
      </div>
      <h1 className="text-center uppercase tracking-widest font-['satoshi'] py-5">
        {item.title}
      </h1>
    </div>
  );
};

export default CollectionCard;
