import React from "react";

const Footer = () => {
  return (
    <div className="w-full">
      <div className="max-w-screen-lg mx-auto py-10 flex  items-center">
        <div className="basis-1/2 flex items-center justify-center ">
          <h1 className="text-[9rem] tracking-tight font-bold">refokus.</h1>
        </div>
        <div className="basis-1/2 flex gap-3  px-10 pt-10 ">
          <div className="basis-1/3">
            <h4 className="text-zinc-600  mb-5 capitalize">Social</h4>
            {["Instagram", "Twitter (x?)", "LinkdIn"].map((ele, index) => (
              <a key={index} className="block mt-3 text-zinc-600" href="#">
                {ele}{" "}
              </a>
            ))}
          </div>
          <div className="basis-1/3">
            <h4 className="text-zinc-600  mb-5 capitalize">Social</h4>
            {["Instagram", "Twitter (x?)", "LinkdIn"].map((ele, index) => (
              <a key={index} className="block mt-3 text-zinc-600" href="#">
                {ele}{" "}
              </a>
            ))}
          </div>
          <div className="basis-1/2 flex flex-col items-end">
            <p className="text-sm text-right">
              Lorem ipsum dolor, sit amet consectetur adipisicing elit. Porro
              similique temporibus fugit mollitia dignissimos numquam iure.
            </p>
            <img className="w-2/3 h-6 mt-10"
              src="https://cdn.prod.website-files.com/664dc8b6bc52b504509197e4/66bd4a1138d6a32addf4b6b2_premium_partner_badge_enterprise_blue.webp"
              alt=""
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
