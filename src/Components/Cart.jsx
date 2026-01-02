import React, { useContext, useEffect, useState } from "react";
import Navbar from "./Navbar";
import axios from "axios";
import { toast } from "react-toastify";
import { UserContext } from "../Utils/Context";
import { Link } from "react-router-dom";
import { FiPlus, FiMinus } from "react-icons/fi";

const Cart = () => {
  const { carddata } = useContext(UserContext);
  const [allcartproduct, setAllCartProduct] = useState([]);
  const [alluser, setAllUser] = useState([]);
  const [loading, setLoading] = useState(true);
  const [quantities, setQuantities] = useState({});

  const getLoggedInUser = () => {
    const user = localStorage.getItem("user");
    const admin = localStorage.getItem("admin");

    if (user) {
      return JSON.parse(user);
    } else if (admin) {
      return JSON.parse(admin);
    }
    return null;
  };

  const fetchAllData = async () => {
    try {
      const response = await axios.get("http://localhost/api/user/save");
      setAllUser(
        Array.isArray(response.data) ? response.data : [response.data]
      );
      return response.data;
    } catch (error) {
      console.error("Error fetching user data:", error);
      return [];
    }
  };

  const cartdetail = async (users) => {
    const loggedInUser = getLoggedInUser();

    if (!loggedInUser) {
      toast.dismiss();
      toast.warning("Please Login first!", {
        position: "top-center",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
      });
      setLoading(false);
      return;
    }

    try {
      const userdetail = users.find(
        (user) => user.email === loggedInUser.email
      );

      if (!userdetail) {
        setLoading(false);
        return;
      }

      const response = await axios.get(
        `http://localhost/api/cart?uid=${userdetail.id}`
      );
      const cartProducts = Array.isArray(response.data)
        ? response.data
        : [response.data];
      setAllCartProduct(cartProducts);

      const initialQuantities = {};
      cartProducts.forEach((item) => {
        initialQuantities[item.pid] = item.quantity || 1;
      });
      setQuantities(initialQuantities);
    } catch (error) {
      toast.dismiss();
      toast.error(error, {
        position: "top-center",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const users = await fetchAllData();
        await cartdetail(users);
      } catch (error) {
        console.error("Error in initial data fetch:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleDecrement = (pid) => {
    setQuantities((prev) => ({
      ...prev,
      [pid]: Math.max(1, (prev[pid] || 1) - 1),
    }));
  };

  const handleIncrement = (pid) => {
    setQuantities((prev) => ({
      ...prev,
      [pid]: Math.min(10, (prev[pid] || 1) + 1),
    }));
  };

  const handleUpdateQuantity = async (pid, newQuantity) => {
    const loggedInUser = getLoggedInUser();
    if (!loggedInUser) return;

    try {
      const userdetail = alluser.find(
        (user) => user.email === loggedInUser.email
      );
      if (!userdetail) return;

      await axios.put(`http://localhost/api/cart`, {
        uid: userdetail.id,
        pid: pid,
        quantity: newQuantity,
      });

      setAllCartProduct((prev) =>
        prev.map((item) =>
          item.pid === pid ? { ...item, quantity: newQuantity } : item
        )
      );
    } catch (error) {
      toast.dismiss();
      toast.error(error, {
        position: "top-center",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
      });
      // console.error("Error updating quantity:", error);
    }
  };

  const handelupdate = async (quantity, pid) => {
    const loggedInUser = getLoggedInUser();
    if (!loggedInUser) return;

    try {
      const userdetail = alluser.find(
        (user) => user.email === loggedInUser.email
      );
      if (!userdetail) return;

      await axios.put(`http://localhost/api/cart`, {
        uid: userdetail.id,
        pid: pid,
        quantity: quantity,
      });
      toast.dismiss();
      toast.success("Quantity updated successfully!", {
        position: "top-center",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
      });

      // Refresh cart data
      const users = await fetchAllData();
      await cartdetail(users);
    } catch (error) {
      // console.error("Error updating quantity:", error);
      toast.dismiss();
      toast.error("Failed to update quantity", {
        position: "top-center",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
      });
    }
  };

  const handeldelete = async (uid, pid) => {
    const loggedInUser = getLoggedInUser();
    if (!loggedInUser) return;

    try {
      const response = await axios.delete(`http://localhost/api/cart`, {
        data: { uid, pid }, // Axios requires the data to be sent in the 'data' property for DELETE requests
      });

      if (response.data.status === 1) {
        toast.dismiss();
        toast.success("Successfully removed from cart!", {
          position: "top-center",
          autoClose: 3000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "dark",
        });

        // Refresh cart data
        const users = await fetchAllData();
        await cartdetail(users);
      } else {
        throw new Error(response.data.message);
      }
    } catch (error) {
      // console.error("Error deleting item:", error);
      toast.dismiss();
      toast.error(error.message || "Failed to remove item", {
        position: "top-center",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
      });
    }
  };

  useEffect(() => {
    Object.entries(quantities).forEach(([pid, quantity]) => {
      const cartItem = allcartproduct.find((item) => item.pid == pid);
      if (cartItem && cartItem.quantity !== quantity) {
        handleUpdateQuantity(pid, quantity);
      }
    });
  }, [quantities]);

  if (loading) {
    return <div className="bg-pink-200 h-[100%] w-full">Loading...</div>;
  }

  return (
    <div className="mx-auto w-[80%] h-[100%] flex justify-center flex-col">
      {/* <h2 className="text-3xl font-semibold text-center py-10 stroke-black fill-transparent">
        Your Cart
      </h2> */}
      <svg viewBox="0 0 500 100" class="w-full max-w-2xl h-32 mx-auto">
        <defs>
          <filter id="textShadow" x="-50%" y="-50%" width="200%" height="200%">
            <feDropShadow
              dx="0"
              dy="4"
              stdDeviation="3"
              flood-color="rgba(0,0,0,0.4)"
            />
          </filter>
        </defs>

        <text
          x="50%"
          y="50%"
          dominant-baseline="middle"
          text-anchor="middle"
          filter="url(#textShadow)"
          class="fill-transparent stroke-black font-[satoshi] tracking-[0.2em] stroke-[2] text-[40px] font-bold"
        >
          Your Cart
        </text>
      </svg>

      {allcartproduct.length > 0 ? (
        <table className="cart-table">
          <thead className="">
            <tr className="w-full">
              <th className="w-[10%]">ID</th>
              <th className="w-[70%]">Image</th>
              <th className="w-[20%]">Quantity</th>
            </tr>
          </thead>
          <tbody>
            {allcartproduct.map((item, index) => {
              const matchedProduct = carddata.find(
                (product) => product.id == item.pid
              );
              const currentQuantity =
                quantities[item.pid] || item.quantity || 1;

              return (
                <tr
                  key={index}
                  className={`group hover:shadow-[0px_0px_70px_rgba(0,0,0,0.25)] rounded-md transition-all `}
                >
                  <td className="text-center cursor-default">{index + 1}</td>
                  <td>
                    {matchedProduct ? (
                      <div className="flex items-center">
                        <Link to={`/collection/${matchedProduct.id}`}>
                          <img
                            src={matchedProduct.image}
                            alt={matchedProduct.title}
                            className={`w-40 h-40 object-cover mr-5 m-4 group-hover:scale-[110%] rounded-xl transition-all duration-500 `}
                          />
                        </Link>
                        <div className="cursor-default">
                          <p className="font-medium">{matchedProduct.title}</p>
                          <p className="text-gray-600">
                            {matchedProduct.price}
                          </p>
                        </div>
                      </div>
                    ) : (
                      <span>Product not found</span>
                    )}
                  </td>
                  <td className="text-center  h-[100%] w-full">
                    <div className="flex items-center justify-center gap-2">
                      <button
                        onClick={() => handleDecrement(item.pid)}
                        disabled={currentQuantity <= 1}
                        className={`p-1 rounded-full ${
                          currentQuantity <= 1
                            ? "bg-gray-200 cursor-not-allowed"
                            : "bg-zinc-200 hover:bg-zinc-300"
                        }`}
                      >
                        <FiMinus size={16} />
                      </button>
                      <span className="px-2 text-lg">{currentQuantity}</span>
                      <button
                        onClick={() => handleIncrement(item.pid)}
                        disabled={currentQuantity >= 10}
                        className={`p-1 rounded-full ${
                          currentQuantity >= 10
                            ? "bg-gray-200 cursor-not-allowed"
                            : "bg-zinc-200 hover:bg-zinc-300"
                        }`}
                      >
                        <FiPlus size={16} />
                      </button>
                    </div>

                    <button
                      onClick={() => {
                        handelupdate(currentQuantity, item.pid);
                      }}
                      className="update hover:text-white border border-blue-500 rounded-md py-1 px-3 mt-5 mr-2 "
                    >
                      <h1 className="arrow hover:text-white">Update</h1>
                    </button>

                    <button
                      onClick={() => handeldelete(item.uid, item.pid)}
                      className="delete hover:text-white  border border-red-500 rounded-md py-1 px-3  mt-5"
                    >
                      <h1 className="arrow hover:text-white">Remove</h1>
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
          <tfoot>
            <tr>
              <td colSpan="2" className="text-right">
                Total Items :
              </td>
              <td className="text-center">{allcartproduct.length}</td>
            </tr>
          </tfoot>
        </table>
      ) : (
        <p>Your cart is empty</p>
      )}
    </div>
  );
};

export default Cart;
