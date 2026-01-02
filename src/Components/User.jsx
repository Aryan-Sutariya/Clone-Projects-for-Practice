import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link, useParams } from "react-router-dom";
import { IoIosClose } from "react-icons/io";
import { IoMdEyeOff } from "react-icons/io";
import { IoMdEye } from "react-icons/io";
import { ToastContainer } from "react-toastify";
import { toast } from "react-toastify";

const User = () => {
  const [userList, setUserList] = useState([]); // Renamed from 'user' to be more descriptive
  const [edit, setEdit] = useState(false);
  const [currentUser, setCurrentUser] = useState(null); // Initialize as null
  const [regeye1, setRegEye1] = useState(true);
  const [regeye2, setRegEye2] = useState(true);
  const [originalUserEmail, setOriginalUserEmail] = useState("");
  const { id } = useParams();

  function getUser() {
    axios
      .get(`http://localhost:80/api/user/${id}`)
      .then(function (response) {
        if (Array.isArray(response.data)) {
          setUserList(response.data);
        } else {
          setUserList([response.data]);
        }
      })
      .then(console.log("User list = ", userList));
  }

  const handelChange = (event) => {
    const { name, value } = event.target;
    setCurrentUser((prev) => ({ ...prev, [name]: value }));
  };

  const handelSubmit = (event) => {
    event.preventDefault();
    // console.log(validateForm());
    if (!validateForm()) {
      return;
    }
    axios
      .put(`http://localhost:80/api/user/${currentUser.id}`, currentUser)
      .then(function (response) {
        // console.log(response.data);
        toast.dismiss();
        toast.success(
          `${currentUser.name.split(" ")[0]}'s data updated successfully`,
          {
            position: "top-center",
            autoClose: 3000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark",
          }
        );
        setEdit(false);
        getUser();
      })
      .catch(function (error) {
        toast.dismiss();
        toast.error("Failed to update data", {
          position: "top-center",
          autoClose: 3000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "dark",
        });
        console.error(error);
      });
  };

  const handleEditClick = (user) => {
    setCurrentUser({ ...user });
    setOriginalUserEmail(user.email);
    setEdit(true);
  };

  const validateForm = () => {
    toast.dismiss();

    if (!currentUser.name) {
      toast.error("Please enter your name", {
        position: "top-center",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
      });
      return false;
    }

    if (!currentUser.email) {
      toast.error("Please enter your email", {
        position: "top-center",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
      });
      return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(currentUser.email)) {
      toast.error("Please enter a valid email address", {
        position: "top-center",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
      });
      return false;
    }

    if (currentUser.email !== originalUserEmail) {
      const emailExists = userList.some(
        (user) => user.email === currentUser.email && user.id !== currentUser.id
      );
      console.log(emailExists);

      if (emailExists) {
        toast.error("Email already exists", {
          position: "top-center",
          autoClose: 3000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "dark",
        });
        return false;
      }
    }

    if (!currentUser.password) {
      toast.error("Please enter your password", {
        position: "top-center",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
      });
      return false;
    }

    if (!currentUser.confirmpassword) {
      toast.error("Please enter your confirm password", {
        position: "top-center",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
      });
      return false;
    }

    if (currentUser.password != currentUser.confirmpassword) {
      toast.error("Passwords and confrm password should be same.", {
        position: "top-center",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
      });
      return false;
    }
    return true;
  };

  const handleDeleteClick = (userid) => {
    axios
      .delete(`http://localhost:80/api/user/${userid}`)
      .then(function (response) {
        // console.log(response.data);
        getUser();

        // console.log(userList);
      });
  };

  useEffect(() => {
    getUser();
  }, []);

  return (
    <div className="flex h-fit w-fit bg-zinc-400 text-black items-center justify-center">
      <ToastContainer />
      <table>
        <thead>
          <tr>
            <th>Id</th>
            <th>Name</th>
            <th>Email</th>
            <th>Image</th>
            <th>Password</th>
            <th>Confirm Password</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {userList.length > 0 ? (
            userList.map((item, index) => (
              <tr key={index} className="text-black">
                <td className="border border-slate-600 p-2">{item.id}</td>
                <td className="border border-slate-600 p-2">{item.name}</td>
                <td className="border border-slate-600 p-2">{item.email}</td>
                <td className="border border-slate-600 p-2">{item.image}</td>
                <td className="border border-slate-600 p-2">{item.password}</td>
                <td className="border border-slate-600 p-2">
                  {item.confirmpassword}
                </td>

                <td className="border border-slate-600 p-2">
                  <button
                    // className="update mr-2 px-2 py-1 bg-blue-500 text-white rounded"
                    className="update hover:text-white border border-blue-500 rounded-md py-1 px-3 mt-5 mr-2 "
                    onClick={() => handleEditClick(item)}
                  >
                    <h1 className="arrow hover:text-white">Edit</h1>
                  </button>
                  <button
                    // className="px-2 py-1 bg-red-500 text-white rounded"
                    className="delete hover:text-white  border border-red-500 rounded-md py-1 px-3  mt-5"
                    onClick={() => handleDeleteClick(item.id)}
                  >
                    <h1 className="arrow hover:text-white">Delete</h1>
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6" className="text-center p-2">
                No users found
              </td>
            </tr>
          )}
        </tbody>
      </table>
      {edit && currentUser && (
        <div className="fixed top-0 left-0 h-screen w-screen bg-[rgba(0,0,0,0.5)] text-white pointer-events-auto flex items-center justify-center z-50">
          <form
            onSubmit={handelSubmit}
            className="flex items-center justify-center gap-5 flex-col relative backdrop-blur-[5px] bg-[rgba(255,255,255,0.2)] p-10 rounded-md w-1/3"
          >
            <div className="text-white flex items-center justify-between w-3/4">
              <h1 className="text-3xl">Edit</h1>
              <IoIosClose
                onClick={() => {
                  setRegEye1(true);
                  setRegEye2(true);
                  setEdit(false);
                }}
                className="text-5xl hover:text-black hover:cursor-pointer"
              />
            </div>

            <div className="w-3/4">
              <h1>Name</h1>
              <input
                type="text"
                name="name"
                value={currentUser.name || ""}
                onChange={handelChange}
                className="text-black bg-[rgba(255,255,255,0.5)] rounded px-3 py-2 outline-none w-full"
              />
            </div>

            <div className="w-3/4">
              <h1>Email</h1>
              <input
                name="email"
                type="email"
                value={currentUser.email || ""}
                onChange={handelChange}
                className="text-black bg-[rgba(255,255,255,0.5)] rounded px-3 py-2 outline-none w-full"
              />
            </div>

            <div className="w-3/4 relative">
              <h1>Password</h1>
              <input
                type={regeye1 ? "password" : "text"}
                name="password"
                onChange={handelChange}
                value={currentUser.password || ""}
                className="text-black bg-[rgba(255,255,255,0.5)] rounded px-3 py-2 outline-none w-full"
              />
              {regeye1 ? (
                <IoMdEyeOff
                  className="absolute bottom-2 right-3 text-xl text-black cursor-pointer"
                  onClick={() => setRegEye1(false)}
                />
              ) : (
                <IoMdEye
                  className="absolute bottom-2 right-3 text-xl text-black cursor-pointer"
                  onClick={() => setRegEye1(true)}
                />
              )}
            </div>

            <div className="w-3/4 relative">
              <h1>Confirm Password</h1>
              <input
                type={regeye2 ? "password" : "text"}
                name="confirmpassword"
                onChange={handelChange}
                value={currentUser.confirmpassword || ""}
                className="text-black bg-[rgba(255,255,255,0.5)] rounded px-3 py-2 outline-none w-full"
              />
              {regeye2 ? (
                <IoMdEyeOff
                  className="absolute bottom-2 right-3 text-xl text-black cursor-pointer"
                  onClick={() => setRegEye2(false)}
                />
              ) : (
                <IoMdEye
                  className="absolute bottom-2 right-3 text-xl text-black cursor-pointer"
                  onClick={() => setRegEye2(true)}
                />
              )}
            </div>

            <input
              type="submit"
              value={"Update"}
              className="bg-[rgba(0,0,0,0.5)] rounded-md px-5 tracking-wider py-2 hover:bg-[rgba(255,255,255,0.5)] hover:text-black font-['satoshi']"
            />
          </form>
        </div>
      )}
    </div>
  );
};

export default User;
