import React, { useEffect, useState } from "react";
import { IoIosClose } from "react-icons/io";

const Sidebar = ({ props }) => {
  const [border, setBorder] = useState(false);
  // console.log(props);
  const [selectedValues, setSelectedValues] = useState([]);

  const handleCheckboxChange = (value) => {
    setSelectedValues((prev) =>
      prev.includes(value)
        ? prev.filter((item) => item !== value)
        : [...prev, value]
    );
  };
  const handleRemoveItem = (value) => {
    setSelectedValues((prev) => prev.filter((item) => item !== value));
  };
  useEffect(() => {}, [props]);
  return (
    <div
      // className="p-10 max-sm:p-3"
      className={`${
        props ? "openmenu" : "closemenu"
      } bg-white max-sm:overflow-y-scroll  p-10 max-sm:p-3`}
    >
      <h1 className="text-lg ">Filter : </h1>
      <h2>
        <ul className="flex flex-col gap-1 items-start max-sm:overflow-x-scrollw-fit w-full ">
          {selectedValues.length > 0 &&
            selectedValues.map((item, index) => (
              <li
                key={index}
                className="flex items-center gap-3 bg-[rgba(18,18,18,0.9)]
                 max-sm:w-fit text-white rounded-full p-3 text-sm whitespace-nowrap w-fit 
                 max-sm:whitespace-wrap"
              >
                {item}
                <IoIosClose
                  className="size-6  cursor-pointer hover:text-red-500"
                  onClick={() => handleRemoveItem(item)}
                />
              </li>
            ))}
        </ul>
      </h2>
      <h2 className="uppercase text-sm font-semibold pt-8 max-sm:pt-3">
        Availability
      </h2>
      <ul className="flex flex-col gap-1 py-3 items-start ">
        <li className="flex items-center gap-3 max-sm:gap-1">
          <input
            type="checkbox"
            className="bg-transparent outline-none w-fit"
            checked={selectedValues.includes("Availability : In Stock (27)")}
            onChange={() =>
              handleCheckboxChange("Availability : In Stock (27)")
            }
          />
          In Stock (27)
        </li>
        <li className="flex items-center gap-3 max-sm:gap-1">
          <input
            type="checkbox"
            className="bg-transparent outline-none w-fit"
            checked={selectedValues.includes("Availability : Out of Stock (4)")}
            onChange={() =>
              handleCheckboxChange("Availability : Out of Stock (4)")
            }
          />
          Out of Stock (4)
        </li>
      </ul>
      <hr className="my-3 bg-zinc-900 " />
      <h2 className="uppercase text-sm font-semibold py-3 max-sm:py-1">
        Brand
      </h2>
      <ul className="flex flex-col gap-1 py-3">
        <li className="flex items-center  gap-3 max-sm:gap-1">
          <input
            type="checkbox"
            className="bg-transparent outline-none w-fit"
            checked={selectedValues.includes("Brand : The Mono Theme (30)")}
            onChange={() => handleCheckboxChange("Brand : The Mono Theme (30)")}
          />
          The Mono Theme (30)
        </li>
      </ul>
      <hr className="my-3" />
      <h2 className="uppercase text-sm font-semibold py-3 max-sm:py-1">
        Product Type
      </h2>
      <ul className="flex flex-col gap-1 py-3">
        <li className="flex items-center  gap-3 max-sm:gap-1">
          <input
            type="checkbox"
            className="bg-transparent outline-none w-fit"
            checked={selectedValues.includes("Product Type : Git (1)")}
            onChange={() => handleCheckboxChange("Product Type : Git (1)")}
          />
          Git (1)
        </li>
      </ul>
      <hr className="my-3" />
      <h2 className="uppercase text-sm font-semibold py-3 max-sm:py-1">
        More filters
      </h2>
      <ul className="flex flex-col gap-1 py-3">
        <li className="flex items-center  gap-3 max-sm:gap-1">
          <input
            type="checkbox"
            className="bg-transparent outline-none w-fit"
            checked={selectedValues.includes("More filters : Bottom (11)")}
            onChange={() => handleCheckboxChange("More filters : Bottom (11)")}
          />
          Bottom (11)
        </li>
        <li className="flex items-center  gap-3 max-sm:gap-1">
          <input
            type="checkbox"
            className="bg-transparent outline-none w-fit"
            checked={selectedValues.includes("More filters : Dress (6)")}
            onChange={() => handleCheckboxChange("More filters : Dress (6)")}
          />
          Dress (6)
        </li>
        <li className="flex items-center  gap-3 max-sm:gap-1">
          <input
            type="checkbox"
            className="bg-transparent outline-none w-fit"
            checked={selectedValues.includes("More filters : Top (6)")}
            onChange={() => handleCheckboxChange("More filters : Top (6)")}
          />
          Top (6)
        </li>
      </ul>
      <hr className="my-3" />
      <h2 className="uppercase text-sm font-semibold py-3 max-sm:py-1">
        Product rating count
      </h2>
      <ul className="flex flex-col gap-1 py-3">
        <li className="flex items-center  gap-3 max-sm:gap-1">
          <input
            type="checkbox"
            className="bg-transparent outline-none w-fit"
            checked={selectedValues.includes("Product rating count : 1 (3)")}
            onChange={() =>
              handleCheckboxChange("Product rating count : 1 (3)")
            }
          />
          1 (3)
        </li>
        <li className="flex items-center  gap-3 max-sm:gap-1">
          <input
            type="checkbox"
            className="bg-transparent outline-none w-fit"
            checked={selectedValues.includes("Product rating count : 2 (1)")}
            onChange={() =>
              handleCheckboxChange("Product rating count : 2 (1)")
            }
          />
          2 (1)
        </li>
      </ul>

      <hr className="my-3" />
      <h2 className="uppercase text-sm font-semibold py-3 max-sm:py-1">
        color
      </h2>
      <div className="flex items-center gap-5 max-sm:gap-0 max-sm:flex-col max-sm:w-fit">
        <ul className="flex flex-col gap-1 py-3 max-sm:p-0 max-sm:gap-1 ">
          <li
            className="flex items-center gap-1 cursor-pointer hover:bg-zinc-200 hover:rounded-full px-3 py-1"
            onClick={() => handleCheckboxChange("color : Beige")}
          >
            <h1 className="bg-[#F5F5DC] rounded-full p-2 border-[1px] w-fit h-fit border-slate-400"></h1>
            <span>Beige</span>
          </li>
          <li
            className="flex items-center gap-1 cursor-pointer hover:bg-zinc-200 hover:rounded-full px-3 py-1"
            onClick={() => handleCheckboxChange("color : Blue")}
          >
            <h1 className="bg-blue-700 rounded-full p-2 border-[1px] w-fit h-fit border-slate-400"></h1>
            Blue
          </li>
          <li
            className="flex items-center gap-1 cursor-pointer hover:bg-zinc-200 hover:rounded-full px-3 py-1"
            onClick={() => handleCheckboxChange("color : Green")}
          >
            <h1 className="bg-green-700 rounded-full p-2 border-[1px] w-fit h-fit border-slate-400"></h1>
            Green
          </li>
          <li
            className="flex items-center gap-1 cursor-pointer hover:bg-zinc-200 hover:rounded-full px-3 py-1"
            onClick={() => handleCheckboxChange("color : Navy")}
          >
            <h1 className="bg-blue-900 rounded-full p-2 border-[1px] w-fit h-fit border-slate-400"></h1>
            Navy
          </li>
        </ul>
        <ul className="flex flex-col gap-1 py-3 max-sm:p-0 max-sm:gap-1">
          <li
            className="flex items-center gap-1 cursor-pointer hover:bg-zinc-200 hover:rounded-full px-3 py-1"
            onClick={() => handleCheckboxChange("color : Orange")}
          >
            <h1 className="bg-orange-500 rounded-full p-2 border-[1px] w-fit h-fit border-slate-400"></h1>
            Orange
          </li>
          <li
            className="flex items-center gap-1 cursor-pointer hover:bg-zinc-200 hover:rounded-full px-3 py-1"
            onClick={() => handleCheckboxChange("color : Pink")}
          >
            <h1 className="bg-pink-400 rounded-full p-2 border-[1px] w-fit h-fit border-slate-400"></h1>
            pink
          </li>
          <li
            className="flex items-center gap-1 cursor-pointer hover:bg-zinc-200 hover:rounded-full px-3 py-1"
            onClick={() => handleCheckboxChange("color : Whitesmok")}
          >
            <h1 className="bg-slate-300 rounded-full p-2 border-[1px] w-fit h-fit border-slate-400"></h1>
            Whitesmoke
          </li>
          <li
            className="flex items-center gap-1 cursor-pointer hover:bg-zinc-200 hover:rounded-full px-3 py-1"
            onClick={() => handleCheckboxChange("color : Yellow")}
          >
            <h1 className="bg-yellow-500 rounded-full p-2 border-[1px] w-fit h-fit border-slate-400"></h1>
            Yellow
          </li>
        </ul>
      </div>
      <hr className="my-3" />
      <h2 className="uppercase text-sm font-semibold py-3 max-sm:py-1">size</h2>

      <div className="sizer rounded-full p-3 flex gap-0.5 text-[#936D43] whitespace-nowrap max-sm:whitespace-wrap  max-sm:w-[100%] max-sm:overflow-scroll">
        <h2
          className={`border border-${
            border === true && "#936D43"
          } border-transparent rounded-full px-3 py-1 hover:border hover:border-[#936D43] hover:rounded-full hover:px-3 `}
          onClick={() => setBorder(!border)}
        >
          S
        </h2>
        <h2 className="border border-transparent rounded-full px-3 py-1 hover:border hover:border-[#936D43] hover:rounded-full hover:px-3 ">
          M
        </h2>
        <h2 className="border border-transparent rounded-full px-3 py-1 hover:border hover:border-[#936D43] hover:rounded-full hover:px-3 ">
          L
        </h2>
        <h2 className="border border-transparent rounded-full px-3 py-1 hover:border hover:border-[#936D43] hover:rounded-full hover:px-3 ">
          XS
        </h2>
        <h2 className="border border-transparent rounded-full px-3 py-1 hover:border hover:border-[#936D43] hover:rounded-full hover:px-3 ">
          XL
        </h2>
      </div>
    </div>
  );
};

export default Sidebar;
