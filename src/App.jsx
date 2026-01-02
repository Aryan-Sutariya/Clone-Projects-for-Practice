import "./App.css";
import { Routes, Route } from "react-router-dom";
import { useState, useEffect, useContext } from "react";
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
import Home from "./Components/Home";
import CardDetail from "./Components/CardDetail";
import Collection from "./Components/Collection";
import CollectionAll from "./Components/CollectionAll";
import Cart from "./Components/Cart";
import BottumToUp from "./Components/BottumToUp";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import User from "./Components/user";
import { input } from "framer-motion/m";
import { UserContext } from "./Utils/Context";
import Profile from "./Components/AdminProfile";
import ProductForm from "./Components/ProductForm";
import AdminProfile from "./Components/AdminProfile";
import UserProfile from "./Components/UserProfile";

function App() {
  window.document.title = "Mono";
  const { carddata } = useContext(UserContext);

  const [scrollValue, setScrollValue] = useState(0);
  const [profile, setProfile] = useState(false);
  const [register, setRegister] = useState(false);

  const [loginUser, setLoginUser] = useState(null);
  const [adminUser, setAdminUser] = useState(null);

  const [alluser, setAllUser] = useState([]);

  const [alladmin, setAllAdmin] = useState([]);
  const [allcartproduct, setAllCartProduct] = useState([]);

  const [profilename, setProfileName] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [inputs, setInputs] = useState({});
  const [login, setLogin] = useState({});
  const [adminlogin, setAdminLogin] = useState({});
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [product, setProduct] = useState({});

  useEffect(() => {
    const handleScroll = () => {
      setScrollValue(window.scrollY);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Fetch user and admin data on component mount
  useEffect(() => {
    fetchAllData();
    fetchAllAdmin();

    // Check for existing login session
    const storedUser = localStorage.getItem("user");
    const storedAdmin = localStorage.getItem("admin");

    if (storedUser) {
      const user = JSON.parse(storedUser);
      setProfileName(user.name);
      setIsLoggedIn(true);
    } else if (storedAdmin) {
      setProfileName("Admin");
      setIsLoggedIn(true);
    }
  }, []);

  const fetchAllData = () => {
    axios.get("http://localhost/api/user/save").then(function (response) {
      setAllUser(
        Array.isArray(response.data) ? response.data : [response.data]
      );
    });
  };

  const fetchAllAdmin = () => {
    axios.get("http://localhost/api/admin").then(function (response) {
      setAllAdmin(
        Array.isArray(response.data) ? response.data : [response.data]
      );
    });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setInputs((values) => ({ ...values, [name]: value }));
  };

  const handleLoginChange = (event) => {
    const { name, value } = event.target;
    setLogin((values) => ({ ...values, [name]: value }));
  };

  const handleadminLoginChange = (event) => {
    const { name, value } = event.target;
    setAdminLogin((values) => ({ ...values, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (isSubmitting) return;
    setIsSubmitting(true);

    if (!inputs?.name) {
      toast.dismiss();
      toast.error("Name is required", {
        position: "top-center",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
      });
      setIsSubmitting(false);
      return;
    }
    if (!inputs?.email) {
      toast.dismiss();
      toast.error("Email is required", {
        position: "top-center",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
      });
      setIsSubmitting(false);
      return;
    }
    if (!inputs?.image) {
      toast.dismiss();
      toast.error("Image is required", {
        position: "top-center",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
      });
      setIsSubmitting(false);
      return;
    }
    if (!inputs?.password) {
      toast.dismiss();
      toast.error("Password is required", {
        position: "top-center",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
      });
      setIsSubmitting(false);
      return;
    }
    if (!inputs?.confirmpassword) {
      toast.dismiss();
      toast.error("Confirm password is required", {
        position: "top-center",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
      });
      setIsSubmitting(false);
      return;
    }

    const emailExists = alluser.some((user) => user.email === inputs.email);

    if (emailExists) {
      toast.dismiss();
      toast.error("Email is already registered", {
        position: "top-center",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
      });
      setIsSubmitting(false);

      return;
    }

    if (inputs.password != inputs.confirmpassword) {
      toast.error("Password and Confirm Password should be same.", {
        position: "top-center",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
      });
      setIsSubmitting(false);

      return;
    }

    axios
      .post("http://localhost/api/user/save", inputs)
      .then(() => {
        toast.dismiss();
        toast.success("Registration successful!", {
          position: "top-center",
          autoClose: 3000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "dark",
        });
        setRegister(false);
        setProfile(true);
        fetchAllData();
        setIsSubmitting(false);
      })
      .catch((error) => {
        alert(error);
        setIsSubmitting(false);
      });
  };

  const handleadminLogin = (event) => {
    event.preventDefault();
    toast.dismiss();

    if (isSubmitting) return;
    setIsSubmitting(true);
    if (!adminlogin?.email) {
      toast.dismiss();
      toast.error("Please enter admin email", {
        position: "top-center",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
      });
      setIsSubmitting(false);
      return;
    }

    if (!adminlogin?.password) {
      toast.error("Please enter admin password", {
        position: "top-center",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
      });
      setIsSubmitting(false);
      return;
    }

    const adminWithEmail = alladmin.find(
      (admin) => admin.email === adminlogin.email
    );

    if (!adminWithEmail) {
      toast.error("Admin email not found", {
        position: "top-center",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
      });
      setIsSubmitting(false);
      return;
    }

    if (adminWithEmail.password !== adminlogin.password) {
      toast.error("Incorrect admin password", {
        position: "top-center",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
      });
      setIsSubmitting(false);
      return;
    }

    localStorage.setItem(
      "admin",
      JSON.stringify({
        name: adminWithEmail.email,
        email: adminWithEmail.email,
      })
    );

    setAdminUser(adminWithEmail);
    setProfileName("Admin");
    setProfile(false);
    setIsLoggedIn(true);
    setIsSubmitting(false);
    setAdminLogin({});

    toast.success("Admin Login successfully!", {
      position: "top-center",
      autoClose: 3000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "dark",
    });
  };

  const handleLogin = (event) => {
    event.preventDefault();
    if (isSubmitting) return;
    setIsSubmitting(true);

    if (!login?.email) {
      toast.dismiss();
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
      setIsSubmitting(false);
      return;
    }

    if (!login?.password) {
      toast.dismiss();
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
      setIsSubmitting(false);
      return;
    }

    const userWithEmail = alluser.find((user) => user.email === login.email);

    if (!userWithEmail) {
      toast.dismiss();
      toast.error("Email not found", {
        position: "top-center",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
      });
      setIsSubmitting(false);
      return;
    }

    if (userWithEmail.password !== login.password) {
      toast.dismiss();
      toast.error("Incorrect password", {
        position: "top-center",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
      });
      setIsSubmitting(false);
      return;
    }

    localStorage.setItem(
      "user",
      JSON.stringify({
        name: userWithEmail.name,
        email: userWithEmail.email,
      })
    );

    setLoginUser(userWithEmail);
    setProfileName(userWithEmail.name);
    setProfile(false);
    setIsLoggedIn(true);
    setIsSubmitting(false);
    setLogin({});
    toast.dismiss();

    toast.success("Login successfully!", {
      position: "top-center",
      autoClose: 3000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "dark",
    });
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    setIsLoggedIn(false);
    setProfileName("");
    setLoginUser(null);
    setLogin({});
    setIsSubmitting(false);
    toast.dismiss();
    toast.success(profilename + " Logout successfully.", {
      position: "top-center",
      autoClose: 3000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "dark",
    });
  };

  const handleadminLogout = () => {
    localStorage.removeItem("admin");
    setIsLoggedIn(false);
    setProfileName("");
    setAdminUser(null);
    setAdminLogin({});
    setIsSubmitting(false);
    toast.dismiss();
    toast.success("Admin Logout successfully.", {
      position: "top-center",
      autoClose: 3000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "dark",
    });
  };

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

  // const addincart = (id) => {
  //   console.log(loginUser);
  //   if (!loginUser) {
  //     toast.warning("Please Login first!", {
  //       position: "top-center",
  //       autoClose: 3000,
  //       hideProgressBar: false,
  //       closeOnClick: true,
  //       pauseOnHover: true,
  //       draggable: true,
  //       progress: undefined,
  //       theme: "dark",
  //     });
  //     return;
  //   }
  //   console.log(loginUser.email);
  //   axios.get("http://localhost/api/user/save").then(function (response) {
  //     setAllUser(
  //       Array.isArray(response.data) ? response.data : [response.data]
  //     );
  //   });
  //   const userdetail = alluser.find((user) => user.email === login.email);
  //   console.log(userdetail);
  //   console.log(carddata[id]);
  //   console.log([...id, id]);
  // };

  const addincart = (id, value) => {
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
      return;
    }
    console.log(loggedInUser.email);

    const userdetail = alluser.find(
      (user) => user.email === loggedInUser.email
    );
    console.log("user detail = ", userdetail);
    if (!userdetail) {
      toast.dismiss();
      toast.error("User not found!", {
        position: "top-center",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
      });
      return;
    }

    const payload = {
      uid: userdetail.id,
      pid: id,
      quantity: value,
    };
    console.log("user detail = ", payload);

    axios
      .post("http://localhost/api/cart", payload)
      .then((response) => {
        if (response.data.status === 1) {
          toast.dismiss();
          toast.success("Added to cart successfully!", {
            position: "top-center",
            autoClose: 3000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark",
          });
        } else {
          toast.dismiss();
          toast.warning(response.data.message, {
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
        setIsSubmitting(false);
      })
      .catch((error) => {
        toast.dismiss();
        toast.error("Failed to add to cart", {
          position: "top-center",
          autoClose: 3000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "dark",
        });
        setIsSubmitting(false);
      });
  };

  // const cartdetail = () => {
  //   const loggedInUser = getLoggedInUser();

  //   if (!loggedInUser) {
  //     toast.warning("Please Login first!", {
  //       position: "top-center",
  //       autoClose: 3000,
  //       hideProgressBar: false,
  //       closeOnClick: true,
  //       pauseOnHover: true,
  //       draggable: true,
  //       progress: undefined,
  //       theme: "dark",
  //     });
  //     return;
  //   }

  //   const userdetail = alluser.find(
  //     (user) => user.email === loggedInUser.email
  //   );
  //   console.log(userdetail.id);
  //   axios
  //     .get(`http://localhost/api/cart?uid=${userdetail.id}`)
  //     .then(function (response) {
  //       setAllCartProduct(
  //         Array.isArray(response.data) ? response.data : [response.data]
  //       );
  //     })
  //     .catch(function (error) {
  //       console.error("Error fetching cart data:", error);
  //     });
  //   console.log(allcartproduct);
  // };
  // cartdetail();
  return (
    <>
      <ToastContainer />
      <Navbar
        profile={profile}
        setProfile={setProfile}
        register={register}
        setRegister={setRegister}
        profilename={profilename}
        handleLogout={handleLogout}
        handleadminLogout={handleadminLogout}
        handleLogin={handleLogin}
        handleLoginChange={handleLoginChange}
        handleadminLoginChange={handleadminLoginChange}
        handleSubmit={handleSubmit}
        handleadminLogin={handleadminLogin}
        handleChange={handleChange}
        login={login}
        inputs={inputs}
        isLoggedIn={isLoggedIn}
        isSubmitting={isSubmitting}
      />
      {profilename && profilename === "Admin" && (
        <>
          {/* <User />
          <ProductForm /> */}
        </>
      )}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/collection/:id"
          element={
            <CardDetail loginUser={getLoggedInUser()} addincart={addincart} />
          }
        />
        <Route path="/collection/all" element={<CollectionAll />} />
        <Route path="/collection" element={<Collection />} />
        <Route
          path="/cart"
          element={
            <Cart
            // cartdetail={cartdetail}
            // loginUser={getLoggedInUser()}
            // allcartproduct={allcartproduct}
            />
          }
        />
        <Route path="/adminprofile" element={<AdminProfile />}></Route>
        <Route
          path="/userprofile"
          element={
            <UserProfile
              profile={profile}
              profilename={profilename}
              loginUser={loginUser}
              login={login}
            />
          }
        ></Route>
        <Route path="/adminprofile/user" element={<User />} />
      </Routes>
      <Footer />
      <BottumToUp scrollvalue={scrollValue} scrollToTop={scrollToTop} />
    </>
  );
}

export default App;
