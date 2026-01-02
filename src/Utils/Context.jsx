import React, { createContext, useEffect, useState } from "react";
import axios from "axios";
export const UserContext = createContext();

const Context = (props) => {
  const [allproduct, setAllproduct] = useState();
  const fetchallproduct = () => {
    axios.get("http://localhost:80/api/product").then(function (response) {
      setAllproduct(
        Array.isArray(response.data) ? response.data : [response.data]
      );
    });
  };
  useEffect(() => {
    fetchallproduct();
    console.log("all product = ", allproduct);
    // setCardData(allproduct);
  }, []);

  const print = () => {
    // allproduct.map((item, index) => {
    //   console.log(item.isbutton);
    // });
  };

  // print();
  console.log(allproduct);
  const [carddata, setCardData] = useState([
    {
      id: 1,
      image:
        "https://the-mono-theme.myshopify.com/cdn/shop/products/ek-katha-7th-march-20214237-485152_l_1198x1800_dcb168ec-11e5-4b7e-ac5c-d6c11ee24c4d_493x.jpg?v=1663589565",
      hoverimage:
        "https://the-mono-theme.myshopify.com/cdn/shop/products/ek-katha-7th-march-20214171-714226_l_1199x1800_d8ca4a98-1f3f-44b3-9e58-41ef7c74c898_493x.jpg?v=1663589566",
      title: "Silk Organza Skirt",
      price: "From Rs. 22,000",
      isbutton: true,
      isbuttonhover:
        "https://the-mono-theme.myshopify.com/cdn/shop/products/ek-katha-7th-march-20215583-847470_l_1199x1800_be6cb543-913d-428b-91c7-1a1a3b9fdd6a_400x.jpg?v=1669620101",
      first: "bg-orange-500",
      second: "bg-green-700",
    },
    {
      id: 2,
      image:
        "https://the-mono-theme.myshopify.com/cdn/shop/products/ghera-skirt-1-196185_l_1199x1800_64843b97-f818-4e8b-a669-420438316109_493x.jpg?v=1663590149",
      hoverimage:
        "https://the-mono-theme.myshopify.com/cdn/shop/products/ghera-skirt-3-808858_l_1199x1800_e1522a8c-37ac-4de3-b7d3-9b912811bcdd_493x.jpg?v=1663590150",
      title: "Maxi Skirt In Doria And Cotton",
      price: "Rs. 22,000",
      isbutton: false,
    },
    {
      id: 3,
      image:
        "https://the-mono-theme.myshopify.com/cdn/shop/products/basic-pencil-skirt-1-268473_l_1199x1800_bdfb0a1b-ef0a-4ef4-b5a7-08e5a4699cb0_493x.jpg?v=1663590015",
      hoverimage:
        "https://the-mono-theme.myshopify.com/cdn/shop/products/basic-pencil-skirt-2-454876_l_1199x1800_ac6f139b-963f-4073-879d-b3516f95b75e_493x.jpg?v=1663590015",
      title: "Raw White Pencil Skirt",
      price: "Rs. 5,500",
      isbutton: false,
    },
    {
      id: 4,
      image:
        "https://the-mono-theme.myshopify.com/cdn/shop/products/ek-katha-7th-march-20214663-520868_l_1200x_693596b5-e6ad-49fa-96ff-43b750920bdd_493x.jpg?v=1665060293",
      hoverimage:
        "https://the-mono-theme.myshopify.com/cdn/shop/products/ek-katha-7th-march-20214724-452306_l_1200x1800_8b4bf0bf-d5f0-4ebf-b648-558aed01127c_493x.jpg?v=1665060293",
      title: "Batik Mermaid Skirt In Cotton",
      price: "Rs. 13,800",
      isbutton: true,
      isbuttonhover:
        "https://the-mono-theme.myshopify.com/cdn/shop/products/ek-katha-7th-march-20215879-543757_l_1200x1800_50c70c16-10f8-4b14-ab11-b7db951dd836_400x.jpg?v=1665060293",
      first: "bg-green-700",
      second: "bg-orange-500",
    },
    {
      id: 5,
      image:
        "https://the-mono-theme.myshopify.com/cdn/shop/products/ek-katha-7th-march-20214993-888182_l_1200x1800_ced491d7-dc06-4942-bafb-230e4caf1ece_493x.jpg?v=1663588154",
      hoverimage:
        "https://the-mono-theme.myshopify.com/cdn/shop/products/ek-katha-7th-march-20215012-414309_l_1199x1800_9a1623b0-5cf2-4394-9062-a8f837d21523_493x.jpg?v=1663588155",
      title: "Gold Silver Maxi Skirt With Bustier",
      price: "Rs. 20,400",
      isbutton: false,
    },
  ]);
  // setCardData(allproduct);

  const [collection, setCollection] = useState([
    {
      image:
        "https://the-mono-theme.myshopify.com/cdn/shop/collections/bottom-min_600x.jpg?v=1663584425",
      title: "Bottoms",
    },
    {
      image:
        "https://the-mono-theme.myshopify.com/cdn/shop/collections/114746-871736_l_1041x1360_c16a1eac-5f04-46de-83d4-6d30cd2cccb2_600x.webp?v=1663336748",
      title: "Dresses",
    },
    {
      image:
        "https://the-mono-theme.myshopify.com/cdn/shop/collections/ek-katha-7th-march-20214554-669525_l_1199x1800_7a3c6428-52de-4a3c-a38e-6b50d1fd77e8_600x.webp?v=1663581404",
      title: "Jackets Coats",
    },
    {
      image:
        "https://the-mono-theme.myshopify.com/cdn/shop/collections/19a-615231_l_1199x1800_abde305c-3ff5-4a67-bd79-a25944973dd9_600x.webp?v=1663584478",
      title: "Pants",
    },
    {
      image:
        "https://the-mono-theme.myshopify.com/cdn/shop/collections/28a-480697_l_1199x1800_137b49cf-40d0-48d5-bc29-d5875278a129_600x.webp?v=1663587570",
      title: "skirts",
    },
    {
      image:
        "https://the-mono-theme.myshopify.com/cdn/shop/collections/Tops_600x.jpg?v=1663352193",
      title: "Tops",
    },
  ]);

  // const fetchproduct = () => {
  //   axios.post("http://localhost:80/api/product", payload).then((response) => {
  //     if (response.data.status === 1) {
  //       toast.success("Added to cart successfully!", {
  //         position: "top-center",
  //         autoClose: 3000,
  //         hideProgressBar: false,
  //         closeOnClick: true,
  //         pauseOnHover: true,
  //         draggable: true,
  //         progress: undefined,
  //         theme: "dark",
  //       });
  //     } else {
  //       toast.warning(response.data.message, {
  //         position: "top-center",
  //         autoClose: 3000,
  //         hideProgressBar: false,
  //         closeOnClick: true,
  //         pauseOnHover: true,
  //         draggable: true,
  //         progress: undefined,
  //         theme: "dark",
  //       });
  //     }
  //     setIsSubmitting(false);
  //   });
  // };
  // useEffect(() => {
  //   fetchproduct();
  // }, []);

  return (
    <UserContext.Provider value={{ carddata, setCardData, collection }}>
      {props.children}
    </UserContext.Provider>
  );
};

export default Context;
