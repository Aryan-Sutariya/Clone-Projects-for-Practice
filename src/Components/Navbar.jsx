import React, { useEffect } from "react";
import { IoIosArrowDown } from "react-icons/io";
import { CiSearch } from "react-icons/ci";
import { IoPersonOutline } from "react-icons/io5";
import { TiShoppingCart } from "react-icons/ti";
import { Link } from "react-router-dom";
import { CiMenuBurger } from "react-icons/ci";
import { RiCloseLargeLine } from "react-icons/ri";
import { MdArrowForwardIos, MdArrowBackIos } from "react-icons/md";
import { IoIosClose } from "react-icons/io";
import { IoMdEyeOff, IoMdEye } from "react-icons/io";
import ".//Navbar.css";
import { useState } from "react";
import { IoExitOutline } from "react-icons/io5";
import { useNavigate } from "react-router-dom";
import { div } from "framer-motion/m";

const Navbar = ({
  profile,
  setProfile,
  register,
  setRegister,
  profilename,
  handleLogout,
  handleadminLogout,
  handleLogin,
  handleLoginChange,
  handleadminLoginChange,
  handleSubmit,
  handleadminLogin,
  handleChange,
  login,
  inputs,
}) => {
  const navigate = useNavigate();
  const [userlogin, setUserLogin] = useState(true);
  const [adminlogin, setAdminLogin] = useState(false);
  const [profileimage, setProfileImage] = useState();
  // const [profilename, setProfileName] = useState();
  const [navsidebar, setNavSideBar] = useState(false);
  const [navsidebarshop, setNavSideBarShop] = useState(false);
  const [navsidebarabout, setNavSideBarAbout] = useState(false);
  const [shophover, setShopHover] = useState(false);
  const [abouthover, setAboutHover] = useState(false);
  const [profilehover, setProfileHover] = useState(false);
  // const [profile, setProfile] = useState(false);
  // const [register, setRegister] = useState(false);
  const [eye, setEye] = useState(true);
  const [regeye1, setRegEye1] = useState(true);
  const [regeye2, setRegEye2] = useState(true);

  useEffect(() => {
    if (navsidebar) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [
    navsidebar,
    userlogin,
    adminlogin,
    handleadminLogin,
    handleSubmit,
    handleLogin,
    handleLoginChange,
    handleLogout,
    handleadminLoginChange,
  ]);

  return (
    <>
      <p className="bg-black text-white text-center h-7 flex items-center justify-center tracking-[0.1rem] text-sm font-['satoshi']">
        Free shipping on above $100
      </p>

      <div
        className="navbar sticky top-0 z-[50]"
        onMouseLeave={() => {
          setShopHover(false);
          setAboutHover(false);
        }}
      >
        <div className="nav sticky top-0  w-full bg-[#FFFFFF] p-6 flex justify-between items-center left-0 h-fit z-50">
          <CiMenuBurger
            className="navmenu hidden"
            onClick={() => setNavSideBar(!navsidebar)}
          />
          <div className="navbarstart flex items-center justify-start w-[25%]">
            <Link to="/" className="h-full w-full">
              <img
                className="h-[25%] w-[25%]"
                src="https://the-mono-theme.myshopify.com/cdn/shop/files/Logo_3_145x_47b2ed8f-3216-4159-b4f5-890c12320a85.png?v=1671284206&width=218"
                alt=""
              />
            </Link>
          </div>

          <div className="navbarmiddle w-[50%]">
            <ul className="flex items-center gap-7 justify-center">
              <li
                className="flex items-center gap-2 tracking-[0.3em] text-sm hover:cursor-pointer"
                onMouseEnter={() => {
                  setShopHover(true);
                  setAboutHover(false);
                  setProfileHover(false);
                }}
              >
                SHOP{" "}
                <IoIosArrowDown
                  className={`${
                    shophover
                      ? "rotate-180 transition-all duration-500"
                      : "rotate-0 transition-all duration-500"
                  }`}
                />
              </li>
              <li
                className="gap-2 tracking-[0.2em] text-sm font-semi"
                onMouseEnter={() => {
                  setAboutHover(false);
                  setShopHover(false);
                  setProfileHover(false);
                }}
              >
                <Link to="/collection/all">COLLECTION</Link>
              </li>
              <li
                className="gap-2 tracking-[0.2em] text-sm font-semi"
                onMouseEnter={() => {
                  setAboutHover(false);
                  setShopHover(false);
                  setProfileHover(false);
                }}
              >
                NEW ARRIVALS
              </li>
              <li
                className="relative flex items-center gap-2 tracking-[0.2em] text-sm font-semi hover:cursor-pointer"
                onMouseEnter={() => {
                  setAboutHover(true);
                  setShopHover(false);
                  setProfileHover(false);
                }}
              >
                ABOUT{" "}
                <IoIosArrowDown
                  className={`${
                    abouthover
                      ? "rotate-180 transition-all duration-500"
                      : "rotate-0 transition-all duration-500"
                  }`}
                />
              </li>
              <li
                className="flex items-center gap-2 tracking-[0.2em] text-sm font-semi"
                onMouseEnter={() => {
                  setAboutHover(false);
                  setShopHover(false);
                  setProfileHover(false);
                }}
              >
                BLOG
              </li>
            </ul>
          </div>

          <div className="navbarend w-[25%] flex gap-7 justify-end">
            <span>
              <CiSearch className="text-3xl" />
            </span>
            {profilename && profilename != "Admin" && (
              <span>
                <Link to="/cart">
                  <TiShoppingCart className="text-3xl" />
                </Link>
              </span>
            )}

            <span>
              {profilename ? (
                profilename === "Admin" ? (
                  <Link>
                    <IoPersonOutline
                      className="relative flex items-center gap-2 tracking-[0.2em] text-3xl font-semi hover:cursor-pointer"
                      onMouseEnter={() => {
                        setProfileHover(true);
                        setShopHover(false);
                        setAboutHover(false);
                      }}
                    />
                  </Link>
                ) : (
                  <Link>
                    <IoPersonOutline
                      className="relative flex items-center gap-2 tracking-[0.2em] text-3xl font-semi hover:cursor-pointer"
                      onMouseEnter={() => {
                        setProfileHover(true);
                        setShopHover(false);
                        setAboutHover(false);
                      }}
                    />
                  </Link>
                )
              ) : (
                <IoPersonOutline
                  className="text-3xl"
                  onClick={() => setProfile(true)}
                />
              )}
            </span>
          </div>
        </div>

        {/* Mobile Sidebar */}
        <div className="fixed h-screen w-screen top-0 pointer-events-none z-50">
          {navsidebar && (
            <div className="bg-white absolute top-0 left-0 h-screen w-[90%] z-50 p-5 flex flex-col justify-between pointer-events-auto">
              <div className="navsidebarclose  w-full flex flex-col">
                <RiCloseLargeLine
                  className="h-6 w-6"
                  onClick={() => {
                    setNavSideBar(!navsidebar);
                    setNavSideBarShop(false);
                    setNavSideBarAbout(false);
                  }}
                />
                <ul className="flex items-center gap-5 justify-center flex-col pt-8">
                  <li className="relative">
                    <div
                      className="flex items-center justify-between pr-2 gap-2 tracking-[0.15em] text-sm font-semibold"
                      onClick={() => setNavSideBarShop(!navsidebarshop)}
                    >
                      <span>SHOP</span>{" "}
                      <MdArrowForwardIos className="h-4 w-4" />
                    </div>
                  </li>
                  <li
                    onClick={() => {
                      setNavSideBar(!navsidebar);
                      setNavSideBarShop(false);
                      setNavSideBarAbout(false);
                    }}
                    className="gap-2 tracking-[0.15em] text-sm font-semibold "
                  >
                    <Link to="/collection/all">COLLECTION</Link>
                  </li>

                  <li className="gap-2 tracking-[0.15em] text-sm font-semibold ">
                    NEW ARRIVALS
                  </li>

                  <li
                    className="flex items-center justify-between pr-2 gap-2  tracking-[0.15em] text-sm font-semibold"
                    onClick={() => setNavSideBarAbout(!navsidebarabout)}
                  >
                    <span>ABOUT</span> <MdArrowForwardIos className="h-4 w-4" />
                  </li>
                  <li className="flex items-center gap-2 tracking-[0.15em] text-sm font-semibold ">
                    BLOG
                  </li>
                </ul>
              </div>

              <div className=" flex flex-col items-center gap-5 justify-center">
                <div
                  onClick={() => {
                    setProfile(true);
                    setNavSideBar(!navsidebar);
                    setNavSideBarShop(false);
                    setNavSideBarAbout(false);
                  }}
                  className="flex items-center justify-center gap-2 mx-auto  w-fit"
                >
                  {/* <IoPersonOutline className="h-7 w-7" />
                <h1 className="font-['satoshi'] tracking-wider">Log in</h1> */}

                  {profilename ? (
                    <Link
                      to="/"
                      onClick={handleLogout}
                      className="border border-black rounded-md py-1 px-3 flex items-center"
                    >
                      {/* <h1 className="m"> */}
                      Logout {profilename.split(" ")[0]}&nbsp;
                      <IoExitOutline className="text-xs p-0 w-5" />
                      {/* </h1> */}
                      {/* <IoExitOutline className="IoExitOutline max-sm:block sm:hidden text-3xl" /> */}
                    </Link>
                  ) : (
                    <div className="flex items-center justify-center gap-2 mx-auto  w-fit">
                      <IoPersonOutline
                        onClick={() => setProfile(true)}
                        className="h-7 w-7"
                      />
                      <h1 className="font-['satoshi'] tracking-wider">
                        Log in
                      </h1>
                    </div>
                  )}
                </div>
                <div className="flex h-fit w-fit mx-auto gap-3">
                  <img
                    src="../Twitter.png"
                    alt=""
                    className="h-[2rem] w-[2rem]"
                  />
                  <img
                    src="../Facebook.png"
                    alt=""
                    className="h-[2rem] w-[2rem]"
                  />
                  <img
                    src="../Instagram.png"
                    alt=""
                    className="h-[2rem] w-[2rem]"
                  />
                  <img
                    src="../Pintrest.png"
                    alt=""
                    className="h-[2rem] w-[2rem]"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Login Modal */}
          {profile && (
            <div className="login bg-[rgba(0,0,0,0.5)] text-white h-screen w-screen pointer-events-auto flex items-center justify-center">
              <form
                onSubmit={userlogin ? handleLogin : handleadminLogin}
                className="relative flex items-center justify-center gap-5 flex-col backdrop-blur-[5px] bg-[rgba(255,255,255,0.2)] p-10 rounded-md
               md:w-1/2 lg:w-1/3"
              >
                {/* ... (keep your existing login form UI) ... */}
                <div
                  className={`useradmin relative border-b-4 w-full flex items-center `}
                >
                  <h1
                    onClick={() => {
                      setUserLogin(true), setAdminLogin(false);
                    }}
                    className={`user text-2xl cursor-default ${
                      adminlogin ? "" : "text-white"
                    } ${
                      userlogin ? "text-white" : "text-gray-400"
                    } w-1/2 text-center py-1 z-10 transition-all delay-300`}
                  >
                    User&nbsp;login
                  </h1>
                  <h1
                    onClick={() => {
                      setAdminLogin(true), setUserLogin(false);
                    }}
                    className={`admin text-2xl  cursor-default ${
                      adminlogin ? "text-white" : "text-gray-400"
                    } w-1/2  text-center py-1 z-10 transition-all delay-300`}
                  >
                    Admin&nbsp;login
                  </h1>
                  <h1
                    className={`box absolute left-0 ${
                      adminlogin ? "translate-x-[100%]" : "translate-x-[0%]"
                    } transition-all duration-1000 bg-[rgba(0,0,0,0.5)] text-white z-0 w-[50%] py-1 text-2xl top-0 rounded-tr-2xl rounded-tl-2xl`}
                  >
                    &nbsp;{" "}
                  </h1>
                </div>

                <div className="loginclose absolute text-white flex  justify-end w-3/4 top-1 right-1">
                  {/* <h1 className="text-3xl">Login</h1> */}
                  <IoIosClose
                    onClick={() => setProfile(false)}
                    className="text-5xl hover:text-black hover:cursor-pointer"
                  />
                </div>

                {userlogin && (
                  <div className="inputs w-3/4">
                    <h1>Email</h1>
                    <input
                      type="email"
                      name="email"
                      onChange={handleLoginChange}
                      className="text-black bg-[rgba(255,255,255,0.5)]  rounded px-3 py-2 outline-none w-full"
                    />
                  </div>
                )}

                {adminlogin && (
                  <div className="inputs w-3/4">
                    <h1>Email</h1>
                    <input
                      type="email"
                      name="email"
                      onChange={handleadminLoginChange}
                      className="text-black bg-[rgba(255,255,255,0.5)]  rounded px-3 py-2 outline-none w-full"
                    />
                  </div>
                )}

                {userlogin && (
                  <div className="password w-3/4 relative ">
                    <h1 className="">Password</h1>
                    <input
                      type="password"
                      name="password"
                      id="pass"
                      onChange={handleLoginChange}
                      className="text-black  bg-[rgba(255,255,255,0.5)]  rounded px-3 py-2 outline-none w-full"
                    />
                    {eye ? (
                      <IoMdEyeOff
                        className="IoMdEyeOff absolute bottom-2 right-3 text-xl text-black cursor-pointer"
                        onClick={() => {
                          setEye(false);
                          var eye = document.getElementById("pass");
                          eye.type = eye.type === "text" ? "password" : "text";
                        }}
                      />
                    ) : (
                      <IoMdEye
                        className="IoMdEye absolute bottom-2 right-3 text-xl text-black cursor-pointer"
                        onClick={() => {
                          setEye(true);
                          var eye = document.getElementById("pass");
                          eye.type = eye.type === "text" ? "password" : "text";
                        }}
                      />
                    )}
                  </div>
                )}

                {adminlogin && (
                  <div className="password w-3/4 relative ">
                    <h1 className="">Password</h1>
                    <input
                      type="password"
                      name="password"
                      id="pass"
                      onChange={handleadminLoginChange}
                      className="text-black  bg-[rgba(255,255,255,0.5)]  rounded px-3 py-2 outline-none w-full"
                    />
                    {eye ? (
                      <IoMdEyeOff
                        className="IoMdEyeOff absolute bottom-2 right-3 text-xl text-black cursor-pointer"
                        onClick={() => {
                          setEye(false);
                          var eye = document.getElementById("pass");
                          eye.type = eye.type === "text" ? "password" : "text";
                        }}
                      />
                    ) : (
                      <IoMdEye
                        className="IoMdEye absolute bottom-2 right-3 text-xl text-black cursor-pointer"
                        onClick={() => {
                          setEye(true);
                          var eye = document.getElementById("pass");
                          eye.type = eye.type === "text" ? "password" : "text";
                        }}
                      />
                    )}
                  </div>
                )}

                {userlogin && (
                  <div
                    className="nothaveaccount hover:text-blue-400 underline hover:cursor-pointer text-xs"
                    onClick={() => {
                      setRegister(true), setProfile(false);
                    }}
                  >
                    Don't have account
                  </div>
                )}

                <input
                  type="submit"
                  value={"Login"}
                  className="submit bg-[rgba(0,0,0,0.5)] rounded-md px-5 tracking-wider py-2 hover:bg-[rgba(255,255,255,0.5)] hover:text-black"
                />
                {/* ... (rest of login form) ... */}
              </form>
            </div>
          )}

          {/* Registration Modal */}
          {register && (
            <div className="register bg-[rgba(0,0,0,0.5)] text-white h-screen w-screen pointer-events-auto flex items-center justify-center">
              <form
                onSubmit={handleSubmit}
                className="flex items-center justify-center gap-5 flex-col relative backdrop-blur-[5px] bg-[rgba(255,255,255,0.2)] p-10 rounded-md w-1/3"
              >
                {/* ... (keep your existing registration form UI) ... */}
                <div className="registerclose text-white flex items-center justify-between w-3/4">
                  <h1 className="text-3xl">Registration</h1>
                  <IoIosClose
                    onClick={() => setRegister(false)}
                    className="close text-5xl hover:text-black hover:cursor-pointer"
                  />
                </div>

                <div className="inputs w-3/4">
                  <h1>Name</h1>
                  <input
                    type="text"
                    name="name"
                    onChange={handleChange}
                    className="text-black bg-[rgba(255,255,255,0.5)]  rounded px-3 py-2 outline-none  w-full"
                  />
                </div>
                <div className="inputs w-3/4">
                  <h1>Email</h1>
                  <input
                    name="email"
                    type="email"
                    onChange={handleChange}
                    className="text-black bg-[rgba(255,255,255,0.5)] rounded px-3 py-2 outline-none  w-full"
                  />
                </div>
                <div className="inputs w-3/4">
                  <h1>Image</h1>
                  <input
                    name="image"
                    type="file"
                    accept="image/*"
                    onChange={handleChange}
                    className="text-black bg-[rgba(255,255,255,0.5)] rounded px-3 py-2 outline-none w-full"
                  />
                </div>

                <div className="password w-3/4 relative">
                  <h1>Password</h1>
                  <input
                    type="password"
                    name="password"
                    onChange={handleChange}
                    id="regpass1"
                    className="text-black  bg-[rgba(255,255,255,0.5)] rounded px-3 py-2 outline-none  w-full"
                  />
                  {regeye1 ? (
                    <IoMdEyeOff
                      className="IoMdEyeOff absolute bottom-2 right-3 text-xl text-black cursor-pointer"
                      onClick={() => {
                        setRegEye1(false);
                        var eye = document.getElementById("regpass1");
                        eye.type = eye.type === "text" ? "password" : "text";
                      }}
                    />
                  ) : (
                    <IoMdEye
                      className="IoMdEye absolute bottom-2 right-3 text-xl text-black cursor-pointer"
                      onClick={() => {
                        setRegEye1(true);
                        var eye = document.getElementById("regpass1");
                        eye.type = eye.type === "text" ? "password" : "text";
                      }}
                    />
                  )}
                </div>
                <div className="password w-3/4 relative">
                  <h1>Conform Password</h1>
                  <input
                    type="password"
                    name="confirmpassword"
                    onChange={handleChange}
                    id="regpass2"
                    className="text-black  bg-[rgba(255,255,255,0.5)]  rounded px-3 py-2 outline-none  w-full"
                  />
                  {regeye2 ? (
                    <IoMdEyeOff
                      className="IoMdEyeOff absolute bottom-2 right-3 text-xl text-black cursor-pointer"
                      onClick={() => {
                        setRegEye2(false);
                        var eye = document.getElementById("regpass2");
                        eye.type = eye.type === "text" ? "password" : "text";
                      }}
                    />
                  ) : (
                    <IoMdEye
                      className="IoMdEye absolute bottom-2 right-3  text-xl text-black cursor-pointer"
                      onClick={() => {
                        setRegEye2(true);
                        var eye = document.getElementById("regpass2");
                        eye.type = eye.type === "text" ? "password" : "text";
                      }}
                    />
                  )}
                </div>

                <div
                  className="allreadyaccount hover:text-blue-400 underline hover:cursor-pointer text-xs"
                  onClick={() => {
                    setRegister(false), setProfile(true);
                  }}
                >
                  Already have account
                </div>

                <input
                  type="submit"
                  value={"submit"}
                  className="submit bg-[rgba(0,0,0,0.5)] rounded-md px-5 tracking-wider  py-2 hover:bg-[rgba(255,255,255,0.5)] hover:text-black"
                />

                {/* ... (rest of registration form) ... */}
              </form>
            </div>
          )}

          {/* ... (keep your existing shop hover and about hover code) ... */}
          {navsidebarshop && (
            <div className="absolute top-[9%] h-fit  w-[90%] p-5 pt-0 z-[51] bg-white pointer-events-auto">
              <ul className="flex items-center gap-4 justify-center flex-col pt-5">
                <li className="relative">
                  <div
                    className="flex items-center justify-between pr-2 gap-2 tracking-[0.15em] text-sm font-semibold opacity-60"
                    onClick={() => setNavSideBarShop(!navsidebarshop)}
                  >
                    <MdArrowBackIos className="h-4 w-4" />
                    <span>SHOP</span>
                  </div>
                </li>
                <li className="gap-2 tracking-[0.15em] text-md font-semibold pt-3">
                  DRESSES
                </li>
                <li className="flex items-center gap-2 tracking-[0.15em] text-md font-semibold ">
                  TOP
                </li>
                <li className="flex items-center gap-2 tracking-[0.15em] text-md font-semibold ">
                  JACKETS COTS
                </li>
                <li className="flex items-center gap-2 tracking-[0.15em] text-md font-semibold ">
                  BOTTOMS
                </li>
              </ul>
            </div>
          )}
          {navsidebarabout && (
            <div className="absolute top-[9%] h-[50%] z-[51] w-[90%] p-5 pt-0 pointer-events-auto bg-white">
              <ul className="flex items-center gap-3 justify-center flex-col pt-5 ">
                <li className="relative">
                  <div
                    className="flex items-center justify-between pr-2 gap-2 tracking-[0.15em] text-sm font-semibold opacity-60"
                    onClick={() => setNavSideBarAbout(!navsidebarabout)}
                  >
                    <MdArrowBackIos className="h-4 w-4" />
                    <span>ABOUT</span>
                  </div>
                </li>
                <li className="gap-2 tracking-[0.15em] text-md  pt-3">
                  ABOUT US
                </li>
                <li className="flex items-center gap-2 tracking-[0.15em] text-md font-normal ">
                  FAQS
                </li>
                <li className="flex items-center gap-2 tracking-[0.15em] text-md  ">
                  CONTACT US
                </li>
              </ul>
            </div>
          )}
        </div>

        {/* Desktop Hover Menus */}
        {shophover && (
          <div
            className="shophover absolute top-[100%] z-[50] left-0 w-[100%] bg-white flex p-5 gap-10 border-t-2 tracking-wider font-['satoshi']"
            onMouseEnter={() => {
              setShopHover(true);
            }}
            onMouseLeave={() => setShopHover(false)}
          >
            <div className=" flex gap-0 w-1/2 h-[70%] font-['satoshi'] p-5">
              <div className=" w-full ">
                <h1 className="text-lg uppercase hover:cursor-pointer w-fit">
                  Dresses
                </h1>
                <ul className="text-md flex flex-col gap-5 pt-5 items-start opacity-70">
                  <li className="w-3/4 flex leading-none">Criss Cross Yoke</li>
                  <li className="w-3/4 flex leading-none">Off White</li>
                  <li className="w-3/4 flex leading-none">
                    Cotton Silk Chanderi
                  </li>
                  <li className="w-3/4 flex leading-none">Indigo Honeycomb</li>
                </ul>
              </div>

              <div className=" w-full">
                <h1 className="text-lg uppercase w-fit hover:cursor-pointer">
                  Tops
                </h1>
                <ul className="text-md flex flex-col gap-5 pt-5 items-start opacity-70">
                  <li className="w-3/4 flex leading-none">
                    Peplum Organic Cotton
                  </li>
                  <li className="w-3/4 flex  leading-none">
                    Halter Obi Belt Rust
                  </li>
                  <li className="w-3/4 flex  leading-none">
                    Batik Halter Cotton
                  </li>
                  <li className="w-3/4 flex  leading-none">Pintucked Peplum</li>
                </ul>
              </div>

              <div className=" w-full">
                <h1 className="text-lg uppercase w-fit hover:cursor-pointer">
                  Jackets Coats
                </h1>
                <ul className="text-md flex flex-col gap-5 pt-5 items-start opacity-70">
                  <li className="w-3/4 flex  leading-none">
                    Mustard Yellow Cape
                  </li>
                  <li className="w-3/4 flex  leading-none">Tassar Silk</li>
                  <li className="w-3/4 flex  leading-none">
                    Ivory Ruffled Organza
                  </li>
                  <li className="w-3/4 flex  leading-none">Wrap Jacket</li>
                </ul>
              </div>
              <div className=" w-full">
                <h1 className="text-lg uppercase w-fit hover:cursor-pointer">
                  Bottoms
                </h1>
                <ul className="text-md flex flex-col gap-5 pt-5 items-start opacity-70">
                  <li className="w-3/4 flex  leading-none">
                    Raw White Pencil Skirt
                  </li>
                  <li className="w-3/4 flex  leading-none">
                    Silk Organza Skirt
                  </li>
                  <li className="w-3/4 flex  leading-none">Crop Pants</li>
                  <li className="w-3/4 flex  leading-none">
                    Quilted Rust Pencil Pants
                  </li>
                </ul>
              </div>
            </div>

            <div className=" flex gap-5 w-1/2 h-[70%]">
              <div className="w-[70%] h-full">
                <img
                  className="w-full h-full object-cover shadow-xl"
                  src="https://the-mono-theme.myshopify.com/cdn/shop/files/mega-1.jpg?v=1664192677&width=2000"
                  alt=""
                />
              </div>
              <div className="w-[70%] h-full">
                <img
                  className="w-full h-full object-cover shadow-xl"
                  src="https://the-mono-theme.myshopify.com/cdn/shop/files/mega-2.jpg?v=1664192693&width=2000"
                  alt=""
                />
              </div>
            </div>
          </div>
        )}

        {abouthover && (
          <div
            className="abouthover absolute top-[100%] z-[50] left-[58%] w-fit bg-white flex flex-col  gap-3 p-3 border-t-2 uppercase font-['satoshi'] text-sm tracking-widest"
            onMouseEnter={() => {
              setAboutHover(true);
            }}
            onMouseLeave={() => setAboutHover(false)}
          >
            <h1 className="hover:cursor-pointer opacity-90">About us</h1>
            <h1 className="hover:cursor-pointer opacity-90">Faq's</h1>
            <h1 className="hover:cursor-pointer opacity-90">contact us</h1>
          </div>
        )}

        {profilehover && (
          <div
            className="abouthover absolute top-[100%] z-[50] right-[1%] w-fit bg-white flex flex-col  gap-3 p-3 border-t-2 uppercase font-['satoshi'] text-sm tracking-widest"
            onMouseEnter={() => {
              setProfileHover(true);
            }}
            onMouseLeave={() => setProfileHover(false)}
          >
            {profilename ? (
              profilename === "Admin" ? (
                <div>
                  <Link
                    to="/adminprofile"
                    className="hover:cursor-pointer opacity-90 flex items-center"
                  >
                    <h1>Profile</h1>
                  </Link>
                  <Link
                    onClick={(e) => {
                      e.preventDefault();
                      handleadminLogout();
                      navigate("/");
                    }}
                    className="hover:cursor-pointer opacity-90 flex items-center"
                  >
                    <h1>Logout</h1>
                    <IoExitOutline className="text-xl ml-3" />
                  </Link>
                </div>
              ) : (
                <div>
                  <Link
                    to="/userprofile"
                    className="hover:cursor-pointer opacity-90 flex items-center"
                  >
                    <h1>Profile</h1>
                  </Link>
                  <Link
                    onClick={(e) => {
                      e.preventDefault();
                      handleadminLogout();
                      navigate("/");
                    }}
                    className="hover:cursor-pointer opacity-90 flex items-center"
                  >
                    <h1>Logout</h1>
                    <IoExitOutline className="text-xl ml-3" />
                  </Link>
                </div>
              )
            ) : (
              <div>else part</div>
            )}
          </div>
        )}
      </div>
    </>
  );
};

export default Navbar;
