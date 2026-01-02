import React, { useContext } from "react";
import { FaArrowRightLong } from "react-icons/fa6";
import { UserContext } from "../Utils/Context";
import Card from "./Card";
import Button from "./Button";
const People = (props) => {
  const { carddata } = useContext(UserContext);
  return (
    <>
      <div className="flex flex-col items-center justify-center mt-10 gap-3">
        <h1 className="text-center opacity-70 tracking-[0.2em]">
          GET BEST DEAL
        </h1>
        <h1 className="tracking-[0.2em] text-2xl pb-5 text-center">
          {props.title}
        </h1>
      </div>
      <div className="people h-[40em] flex items-center flex-col w-[100%] ">
        <div className="cards no-scrollbar w-fit h-[40em] flex gap-9 p-0 relative whitespace-nowrap  overflow-x-scroll">
          {carddata.map(
            (items, index) =>
              index < 4 && (
                <Card key={index} props={items} index={index} width={1 / 4} />
              )
          )}
        </div>

        <Button title="EXPLORE MORE" />
      </div>
    </>
  );
};

export default People;
