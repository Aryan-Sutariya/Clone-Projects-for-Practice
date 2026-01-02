import React from "react";
import News from "./News";
import Button from "./Button";
const Newses = () => {
  const data = [
    {
      url: "https://the-mono-theme.myshopify.com/cdn/shop/articles/BANNER_3_d0a31a75-d313-469f-814f-c844366dbabd_493x.jpg?v=1664281375",
      comment: 1,
      title: "Handloom Over Machine Made",
      date: "SEP 27, 2022",
      discription:
        "Handloom has been a very decisive choice for us from the very beginning. Why handloom and not mill made? What are the implications of this choice for the makers of...",
    },
    {
      url: "https://the-mono-theme.myshopify.com/cdn/shop/articles/Pink_blooms_493x.jpg?v=1664278469",
      comment: 3,
      title: "Pink",
      date: "SEP 27, 2022",
      discription:
        "Garhwal is simply beautiful. These images of blooms amidst the rocks are from my trip in 2019. It is a remote, untouristy location, an hour from New Tehri. This was...",
    },
    {
      url: "https://the-mono-theme.myshopify.com/cdn/shop/articles/Bell_makers_of_Kutch_493x.jpg?v=1664278235",
      comment: 0,
      title: "Bell maker and His Wares",
      date: "SEP 27, 2022",
      discription:
        "Walking through the dusty lanes surrounded by beautiful shades of earthy yellows and browns we discover Hussain Lohar working on a metal bell or 'Ghantadi' as it is locally called...",
    },
  ];
  return (
    <>
      {/* <div> */}

      <div className="newses h-screen flex flex-col items-center justify-start bg-[#FBEFE4]">
        <h1 className=" h-1/6 flex items-end pb-8 tracking-[0.2rem] font-xl text-2xl">FROM THE NEWS</h1>
        <div className="newsespart flex items-start justify-center h-3/4 gap-8  w-full px-10 pb-5">
          {data.map((item, index) => (
            <News props={item} key={index} />
          ))}
        </div>
        <Button title="view all"></Button>
      </div>
      {/* </div> */}
    </>
  );
};

export default Newses;
