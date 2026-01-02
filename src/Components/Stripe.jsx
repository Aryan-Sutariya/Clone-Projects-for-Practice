import React from "react";

const Stripe = ({props}) => {
  return (
    <div className="w-1/6 text-white border-2 border-l-0 border-zinc-600 px-3 py-4 flex items-center justify-between">
      <img className="h-[2em] w-[8em]" src={props.url} alt="" />
      <span className="font-semibold">{props.number}</span>
    </div>
  );
};

export default Stripe;
