import { useState } from "react";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";

const ProductForm = ({ initialData = {}, onSubmit }) => {
  const [formData, setFormData] = useState({
    id: initialData.id || 1,
    image: initialData.image || "",
    hoverimage: initialData.hoverimage || "",
    title: initialData.title || "",
    price: initialData.price || "",
    isbutton: initialData.isbutton || false,
    isbuttonhover: initialData.isbuttonhover || "",
    first: initialData.first || "",
    second: initialData.second || "",
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    console.log(formData);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.dismiss();
    if (!formData?.image) {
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
      return;
    }
    if (!formData?.hoverimage) {
      toast.error("Hover image link is required", {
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
    if (!formData?.title) {
      toast.error("title is required", {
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
    if (!formData?.price) {
      toast.error("Price is required", {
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
    

    // Prevent multiple submissions
    // setIsSubmitting(true);

    console.log(formData);
    axios.post("http://localhost:80/api/product", formData).then((response) => {
      if (response.data.status === 1) {
        toast.success("Product added successfully!", {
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
      //   setIsSubmitting(false);
    });
    //   .finally(() => {
    //     setIsSubmitting(false);
    //   });
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto p-4 space-y-4">
      <div>
        <label className="block mb-1">ID:</label>
        <input
          type="number"
          name="id"
          value={formData.id}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />
      </div>

      <div>
        <label className="block mb-1">Image URL:</label>
        <input
          type="text"
          name="image"
          value={formData.image}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />
      </div>

      <div>
        <label className="block mb-1">Hover Image URL:</label>
        <input
          type="text"
          name="hoverimage"
          value={formData.hoverimage}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />
      </div>

      <div>
        <label className="block mb-1">Title:</label>
        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />
      </div>

      <div>
        <label className="block mb-1">Price:</label>
        <input
          type="text"
          name="price"
          value={formData.price}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />
      </div>

      <div className="flex items-center">
        <input
          type="checkbox"
          id="isbutton"
          name="isbutton"
          checked={formData.isbutton}
          onChange={handleChange}
          className="mr-2"
        />
        <label htmlFor="isbutton">Has Button</label>
      </div>

      {formData.isbutton && (
        <div>
          <label className="block mb-1">Button Hover Image URL:</label>
          <input
            type="text"
            name="isbuttonhover"
            value={formData.isbuttonhover}
            onChange={handleChange}
            className="w-full p-2 border rounded"
          />
        </div>
      )}

      <div>
        <label className="block mb-1">First Color Class:</label>
        <select
          name="first"
          value={formData.first}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        >
          <option value="">Select a color</option>
          <option value="bg-orange-500">Orange</option>
          <option value="bg-green-700">Green</option>
          <option value="bg-blue-500">Blue</option>
          <option value="bg-red-500">Red</option>
          <option value="bg-yellow-500">Yellow</option>
        </select>
      </div>

      <div>
        <label className="block mb-1">Second Color Class:</label>
        <select
          name="second"
          value={formData.second}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        >
          <option value="">Select a color</option>
          <option value="bg-orange-500">Orange</option>
          <option value="bg-green-700">Green</option>
          <option value="bg-blue-500">Blue</option>
          <option value="bg-red-500">Red</option>
          <option value="bg-yellow-500">Yellow</option>
        </select>
      </div>

      <button
        type="submit"
        className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
      >
        Submit
      </button>
    </form>
  );
};

export default ProductForm;
