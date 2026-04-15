import React, { useContext, useEffect, useRef, useState } from "react";
import { Link, useLoaderData, useNavigate } from "react-router";
import { capitalize } from "../../utils/reuse";
import { FaArrowLeftLong } from "react-icons/fa6";
import { AuthContext } from "../../context/AuthContext";
import Swal from "sweetalert2";

const ProductDetails = () => {
  const navigate = useNavigate();
  const [bids, setBids] = useState([]);
  const product = useLoaderData();
  const { user } = useContext(AuthContext);
  const bidsModal = useRef(null);

  const handleModalOpen = () => {
    if (!user) {
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Please Login...",
        footer: '<a href="#">Why do I have this issue?</a>',
      });
      navigate("/login");
    } else {
      bidsModal.current.showModal();
    }
  };

  const handleModalClose = () => {
    bidsModal.current.close();
  };

  const handlePostBid = (e) => {
    e.preventDefault();
    const buyer_image = e.target.photoURL.value;
    const buyer_name = e.target.buyer_name.value;
    const buyer_contact = e.target.contactNumber.value;
    const buyer_email = e.target.email.value;
    const bid_price = e.target.price.value;

    const newBid = {
      product: _id,
      buyer_image,
      buyer_name,
      buyer_contact,
      buyer_email,
      bid_price,
      status: "pending",
    };

    console.log(newBid);

    fetch("http://localhost:3000/bids", {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(newBid),
    })
      .then((res) => res.json())
      .then((data) => {
        console.log("After Post Bids ", data);
        if (data.insertedId) {
          Swal.fire({
            position: "top-end",
            icon: "success",
            title: "Your bids placed successfully",
            showConfirmButton: false,
            timer: 1500,
          });
          bidsModal.current.close();

          newBid._id = data.insertedId;
          const newBids = [...bids, newBid];
          newBids.sort((a, b) => b.bid_price - a.bid_price);
          setBids(newBids);
        }
      });
  };

  const {
    _id,
    title,
    image,
    price_min,
    price_max,
    category,
    created_at,
    status,
    location,
    email,
    seller_image,
    seller_name,
    condition,
    usage,
    description,
    seller_contact,
  } = product;

  const isSeller = user?.email === email;

  const handleRemoveBid = (id, name) => {
    console.log(id, name);
    Swal.fire({
      title: "Are you sure?",
      text: `You won't be able to revert ${name}'s bid"`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed)
        fetch(`http://localhost:3000/bid/${id}`, {
          method: "DELETE",
        })
          .then((res) => res.json())
          .then((data) => {
            console.log(data);
            Swal.fire({
              title: "Deleted!",
              text: `${name}'s bid  has been deleted.`,
              icon: "success",
            });
          });
          const remainingBids = bids.filter(bid => bid?._id !== id)

          setBids(remainingBids)
      //
    });
  };

  useEffect(() => {
    fetch(`http://localhost:3000/products/bids/${_id}`)
      .then((res) => res.json())
      .then((data) => {
        console.log(data);
        setBids(data);
      });
  }, [_id]);

  const handleAcceptBid = (bidId) => {
    fetch(`http://localhost:3000/bids/accept/${bidId}`, {
      method: "PATCH",
    })
      .then((res) => res.json())
      .then((data) => {
        console.log(data);

        Swal.fire({
          icon: "success",
          title: "Offer Accepted!",
          text: "Product marked as sold",
          timer: 1500,
          showConfirmButton: false,
        });

        // 🔥 UI UPDATE START

        // 1. bids update
        const updatedBids = bids
          .filter((bid) => bid._id === bidId) // 🔥 শুধু accepted bid রাখবে
          .map((bid) => ({ ...bid, status: "confirmed" }));

        setBids(updatedBids);

        // 2. product status update (optional but good)
        product.status = "sold";

        // 🔥 UI UPDATE END
      });
  };

  return (
    <div className="bg-base-300 py-10">
      <div className=" max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 lg:gap-5 p-3 lg:p0">
          <div className="col-span-5 space-y-3">
            <div className="p-3 bg-[#D9D9D9] rounded-md">
              <img
                src={image}
                className="aspect-5/4 w-full rounded-md"
                alt=""
              />
            </div>

            {/* product description */}
            <div className="p-3 bg-[#FFFFFF] rounded-md">
              <h4 className="text-2xl font-semibold text-[#001931] mb-5">
                Product Description
              </h4>

              <div className="grid grid-cols-2">
                <p className="text-[#001931]">
                  <span className="text-primary">Condition:</span>{" "}
                  {capitalize(condition)}
                </p>
                <p className="text-[#001931]">
                  <span className="text-primary">Usage:</span> {usage}
                </p>
              </div>
              <div className="divider divider-neutral"></div>

              <p className="text-[#969A9D] text-[16px]">{description}</p>
            </div>
          </div>
          {/* right side details */}
          <div className="col-span-7 space-y-4">
            <div className="py-10 lg:py-0 space-y-1.5 px-2">
              <Link
                to="/allProducts"
                className="flex items-center gap-2 text-xl"
              >
                {" "}
                <FaArrowLeftLong /> <span>Back To Products</span>
              </Link>
              <h1 className="text-5xl text-[#001931] font-bold">{title}</h1>
              <div className="badge bg-[#9E39B8]/85 rounded-full text-white">
                {category}
              </div>
              {/* <div className="badge badge-soft badge-info">{title}</div> */}
            </div>

            <div className="bg-[#ffffff] p-3 rounded-sm">
              <p className="text-[28px] text-[#4CAF50] font-bold">
                ${price_min} - {price_max}
              </p>
              <p className="text-[16px] text-[#001931]">Price Starts From</p>
            </div>

            <div className="bg-[#ffffff] p-3 rounded-sm">
              <p className="text-2xl pb-4 font-semibold">Product Details</p>
              <p className="text-[16px] text-[#001931] font-semibold">
                Product Id: <span className="font-normal">{_id}</span>
              </p>
              <p className="text-[16px] text-[#001931] font-semibold">
                Posted:{" "}
                <span className="font-normal">
                  {new Date(created_at).toLocaleDateString("en-US")}
                </span>
              </p>
            </div>

            <div className="bg-[#ffffff] p-3 rounded-sm">
              <p className="text-2xl pb-4 font-semibold">Seller Information</p>
              <div className="flex gap-2 items-center py-2">
                <div className="dropdown dropdown-end">
                  <div
                    tabIndex={0}
                    role="button"
                    className="btn btn-ghost btn-circle avatar"
                  >
                    <div className="w-10 rounded-full">
                      <img alt="Seller Image not found" src={seller_image} />
                    </div>
                  </div>
                </div>
                <div>
                  <p className="text-lg ">{seller_name}</p>
                  <p className="text-sm">{email}</p>
                </div>
              </div>
              <p className="text-[16px] text-[#001931] font-semibold">
                Location: <span className="font-normal">{location}</span>
              </p>
              <p className="text-[16px] text-[#001931] font-semibold">
                Contact: <span className="font-normal">{seller_contact}</span>
              </p>
              <p className="text-[16px] text-[#001931] font-semibold">
                Status: <span className="font-normal">{status}</span>
              </p>
            </div>
            <button
              onClick={handleModalOpen}
              className="btn btn-gradient w-full"
            >
              I Want Buy This Product
            </button>
          </div>
        </div>
        {bids?.length ? (
          isSeller && (
            <div>
              <h3 className="text-5xl text-[#001931] font-bold py-5">
                Bids For This Products:{" "}
                <span className="text-gradient">{bids.length}</span>
              </h3>

              {/* bids Table */}

              <div>
                <div className="overflow-x-auto">
                  <table className="table bg-amber-50 ">
                    {/* head */}
                    <thead>
                      <tr>
                        <th>SL No</th>
                        <th>Product</th>
                        <th>Buyer Name</th>
                        <th>Bid Price</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {/* row 1 */}

                      {bids.map((bid, index) => (
                        <tr key={bid._id}>
                          <th>
                            <label>{index + 1}</label>
                          </th>
                          <td>
                            <div className="flex items-center gap-3">
                              <div className="avatar">
                                <div className="mask mask-squircle h-12 w-12">
                                  <img
                                    src={image}
                                    alt="Avatar Tailwind CSS Component"
                                  />
                                </div>
                              </div>
                              <div>
                                <div className="font-bold"> {title}</div>
                                <div className="text-sm opacity-50">
                                  ${price_min} - {price_max}
                                </div>
                              </div>
                            </div>
                          </td>
                          <td>
                            <div className="flex items-center gap-3">
                              <div className="avatar">
                                <div className="w-10 rounded-full">
                                  <img
                                    alt="Seller Image not found"
                                    src={bid?.buyer_image}
                                  />
                                </div>
                              </div>
                              <div>
                                <div className="font-bold">
                                  {" "}
                                  {bid?.buyer_name}
                                </div>
                                <div className="text-sm opacity-50">
                                  {bid?.buyer_email}
                                </div>
                              </div>
                            </div>
                          </td>
                          <td>{bid?.bid_price}</td>
                          <th className="">
                            <div className="flex gap-3">
                              <button
                                onClick={() => handleAcceptBid(bid?._id)}
                                disabled={status === "sold"}
                                className="btn btn-outline btn-success"
                              >
                                Accept Offer
                              </button>
                              <button
                                onClick={() => handleRemoveBid(bid?._id,  bid?.buyer_name)}
                                className="btn btn-outline btn-error"
                                disabled={status === "sold"}
                              >
                                Reject Offer
                              </button>
                            </div>
                          </th>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )
        ) : (
          <p className="text-gradient text-center py-20 text-3xl font-bold">
            Bids not found
          </p>
        )}
      </div>

      <dialog ref={bidsModal} className="modal modal-bottom sm:modal-middle">
        <div className="modal-box">
          <div className="">
            <form onSubmit={handlePostBid} className="fieldset bg-transparent ">
              <div className="space-y-2 py-5">
                <legend className="text-center text-3xl font-semibold">
                  Give Seller Your Offered Price
                </legend>
              </div>

              <div className=" space-y-3">
                <div className="flex gap-3">
                  <span>
                    <label className="label text-sm text-[#001931]">
                      Buyer Name
                    </label>
                    <input
                      type="text"
                      name="buyer_name"
                      className="input w-full"
                      readOnly
                      defaultValue={user?.displayName}
                      // placeholder="smsowkothasan@gmail.com"
                    />
                  </span>
                  <span>
                    <label className="label text-sm text-[#001931]">
                      Buyer Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      className="input w-full"
                      readOnly
                      defaultValue={user?.email}
                      // placeholder="smsowkothasan@gmail.com"
                    />
                  </span>
                </div>

                <label className="label text-sm text-[#001931]">
                  Buyer Image URL
                </label>
                <input
                  type="text"
                  name="photoURL"
                  readOnly
                  className="input w-full"
                  defaultValue={user?.photoURL}
                />
                <label className="label text-sm text-[#001931]">
                  Place Your Price
                </label>
                <input
                  type="number"
                  name="price"
                  min={price_min}
                  max={price_max}
                  className="input w-full"
                  placeholder={`Price Start ${price_min} to ${price_max}`}
                />

                <label className="label text-sm text-[#001931]">
                  Contact Info
                </label>
                <input
                  type="text"
                  name="contactNumber"
                  className="input w-full"
                  placeholder="e.g. +1-555-1234"
                />
              </div>

              <div className="flex justify-end mt-5 items-center gap-4">
                <button
                  type="button"
                  onClick={handleModalClose}
                  className="btn btn-outline btn-primary hover:bg-transparent text-gradient"
                >
                  Close
                </button>

                <button className="btn btn-gradient  text-[16px]">
                  Submit
                </button>
              </div>
            </form>
          </div>
        </div>
      </dialog>
    </div>
  );
};

export default ProductDetails;
