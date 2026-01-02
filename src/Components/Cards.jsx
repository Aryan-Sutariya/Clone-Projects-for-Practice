import React, { useContext } from "react";
import Card from "./Card";
import { UserContext } from "../Utils/Context";
import Button from "./Button";

const Cards = (props) => {
  const { carddata } = useContext(UserContext);
  console.log(carddata);
  return (
    <>
      <h1 className="mt-[2rem] text-center font-semi text-2xl tracking-[0.2rem] font-['satoshi']">
        {props.title}
      </h1>
      <div className="maincard flex items-center justify-center flex-col w-full">
        <div className="cards  no-scrollbar w-full h-[40em]  flex gap-9 p-10 relative whitespace-nowrap overflow-x-scroll">
          {carddata.map((items, index) => (
            <Card key={index} index={index} width={1 / 4} />
          ))}
        </div>
        <div className="cardsbutton w-full">
          <Button title="EXPLORE MORE" />
        </div>
      </div>
    </>
  );
};

export default Cards;
