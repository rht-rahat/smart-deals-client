import React, { use } from "react";
import { FaArrowLeftLong } from "react-icons/fa6";
import { Link } from "react-router";
import { AuthContext } from "../../context/AuthContext";
import Swal from "sweetalert2";

const CreateProduct = () => {
  const { user } = use(AuthContext);

  const handleCreateProduct = (e) => {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);
    const newProducts = Object.fromEntries(formData.entries());
    const newProduct = {
      ...newProducts,
      created_at: new Date().toLocaleDateString(),
      status: "pending"
    }

    fetch("http://localhost:3000/products", {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(newProduct),
    })
      .then((res) => res.json())
      .then((data) => {
        // console.log("After Post Product", data);
        if (data.insertedId) {
          Swal.fire({
            position: "top-end",
            icon: "success",
            title: "Your work has been saved",
            showConfirmButton: false,
            timer: 1500,
          });
        }
      });
  };

  return (
    <div className="flex justify-center items-center h-auto my-5">
      <div className="shadow-lg border-base-300 rounded-box w-4xl  p-4">
        <form
          onSubmit={handleCreateProduct}
          className="fieldset bg-transparent "
        >
          <div className="space-y-2 py-5">
            <div className="flex items-center justify-center">
              <Link
                to="/allProducts"
                className="flex items-center gap-2 text-lg text-center"
              >
                {" "}
                <FaArrowLeftLong /> <span>Back To Products</span>
              </Link>
            </div>
            <legend className="text-center text-3xl font-semibold">
              Create A <span className="text-gradient">Product</span>
            </legend>
          </div>

          <div className="flex gap-3 space-y-3">
            <div className="flex-1">
              <label className="label text-sm text-[#001931]">Title</label>
              <input
                type="text"
                required
                name="title"
                className="input w-full"
                placeholder="e.g. Yamaha Fz Guitar for Sale"
              />
            </div>

            <div className="flex-1">
              <label className="label text-sm text-[#001931]">Categories</label>

              <select
                defaultValue="Pick a browser"
                name="category"
                required
                className="select w-full"
              >
                <option disabled={true}>Pick a categories</option>
                <option value="electronics">Electronics</option>
                <option value="mobile">Mobile Phones</option>
                <option value="laptops">Laptops & Computers</option>
                <option value="appliances">Home Appliances</option>
                <option value="furniture">Furniture</option>
                <option value="fashion">Fashion & Clothing</option>
                <option value="accessories">Shoes & Accessories</option>
                <option value="living">Home & Living</option>
              </select>
            </div>
          </div>

          {/* second row */}

          <div className="flex gap-3 space-y-3">
            <div className="flex-1">
              <label className="label text-sm text-[#001931]">
                Min Price You Want to Sale ($)
              </label>
              <input
                type="text"
                required
                name="price_min"
                className="input w-full"
                placeholder="e.g. 18.5"
              />
            </div>

            <div className="flex-1">
              <label className="label text-sm text-[#001931]">
                Max Price You Want to Sale ($)
              </label>
              <input
                type="text"
                required
                name="price_max"
                className="input w-full"
                placeholder="e.g. 18.5"
              />
            </div>
          </div>

          {/* 3rd row */}

          <div className="flex gap-3 space-y-3">
            <div className="flex-1">
              <label className="label text-sm text-[#001931] py-1">
                Product Condition
              </label>
              <div className="flex gap-3">
                <div className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="condition"
                    value="new"
                    className="radio radio-primary"
                    defaultChecked
                  />
                  <span>Brand New</span>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="condition"
                    value="used"
                    className="radio radio-primary"
                  />
                  <span>Used</span>
                </div>
              </div>
            </div>

            <div className="flex-1">
              <label className="label text-sm text-[#001931]">
                Product Usage Time
              </label>
              <input
                type="text"
                required
                name="usage"
                className="input w-full"
                placeholder="e.g. 18.5"
              />
            </div>
          </div>

          {/* 4th row */}
          <div className="flex gap-3 space-y-3">
            <div className="flex-1">
              <label className="label text-sm text-[#001931]">
                Seller Name
              </label>
              <input
                type="text"
                name="seller_name"
                readOnly
                defaultValue={user?.displayName}
                className="input w-full"
                placeholder="e.g. seller name"
              />
            </div>

            <div className="flex-1">
              <label className="label text-sm text-[#001931]">
                Seller Email
              </label>
              <input
                type="email"
                name="email"
                defaultValue={user?.email}
                className="input w-full"
                placeholder="e.g. Seller Name"
              />
            </div>
          </div>

          {/* fifth row */}

          <div className="flex gap-3 space-y-3">
            <div className="flex-1">
              <label className="label text-sm text-[#001931]">
                Seller Contact
              </label>
              <input
                type="text"
                name="seller_contact"
                className="input w-full"
                required
                placeholder="e.g. seller contact"
              />
            </div>

            <div className="flex-1">
              <label className="label text-sm text-[#001931]">
                Seller Image URL
              </label>
              <input
                type="text"
                name="seller_image"
                defaultValue={user?.photoURL}
                className="input w-full"
                placeholder="https://..."
              />
            </div>
          </div>

          {/* sixth row */}

          <div className="space-y-3">
            <label className="label text-sm text-[#001931]">
              Your Product Image URL
            </label>
            <input
              type="text"
              required
              name="image"
              className="input w-full"
              placeholder="https://..."
            />
          </div>

          <div className="space-y-3">
            <label className="label text-sm text-[#001931]">Location</label>
            <input
              type="text"
              name="location"
              required
              className="input w-full"
              placeholder="city, country"
            />
          </div>

          <div className="space-y-3">
            <label className="label text-sm text-[#001931]">
              Simple Description about our product
            </label>
            <textarea
              type="text"
              required
              name="description"
              className="textarea h-24 w-full"
              placeholder="e.g. I bought this product 3 month ago. did not used more than 1/2 time. actually learning
              guitar is so tough..... "
            ></textarea>
          </div>

          <button className="btn btn-gradient mt-4 text-[16px] ">
            Create A Product
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateProduct;
