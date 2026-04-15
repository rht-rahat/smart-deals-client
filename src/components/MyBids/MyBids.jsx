import React, { use, useEffect, useState } from "react";
import { AuthContext } from "../../context/AuthContext";
import Swal from "sweetalert2";

const MyBids = () => {
  const { user } = use(AuthContext);
  const [bids, setBids] = useState([]);
  // console.log(user.accessToken);

  useEffect(() => {
    fetch(`http://localhost:3000/bids?email=${user?.email}`, {
      headers: {
        authorization: `Bearer ${user?.accessToken}`
      }
    })
      .then((res) => res.json())
      .then((data) => {
        console.log(data);
        data.sort((a, b) => b.bid_price - a.bid_price);
        setBids(data);
      });
  }, [user]);

  const handleDeleteBid = (_id) => {
    // console.log(_id);
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed)
        fetch(`http://localhost:3000/bid/${_id}`, {
          method: "DELETE",
        })
          .then((res) => res.json())
          .then((data) => {
            console.log(data);
            if (data.deletedCount) {
              Swal.fire({
                title: "Deleted!",
                text: "Your bid has been deleted.",
                icon: "success",
              });
            }
            const remainingBids = bids.filter(bid => bid._id !== _id)
            setBids(remainingBids)
          });
    });
  };

  return (
    <div className="bg-base-300 h-dvh">
      <div className="max-w-7xl mx-auto">
        <h3 className="text-5xl text-[#001931] font-bold py-5">
          My Bids: <span className="text-gradient">{bids.length}</span>
        </h3>

        {/* bids Table */}

        <div>
          <div className="overflow-x-auto ">
            <table className="table bg-white ">
              {/* head */}
              <thead>
                <tr>
                  <th>SL No</th>
                  {/* <th>Product</th> */}
                  <th>Seller</th>
                  <th>Bid Price</th>
                  <th>Status</th>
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
                    {/* <td>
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
                    </td> */}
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
                          <div className="font-bold"> {bid?.buyer_name}</div>
                          <div className="text-sm opacity-50">
                            {bid?.buyer_email}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td>{bid?.bid_price}</td>
                    <td>
                      <div className={`badge badge-soft ${bid?.status === "confirmed" ? "badge-success" : bid?.status === "pending" ? "badge-warning" : "badge-error"}`}>

                        {bid?.status}
                      </div>
                    </td>
                    <th className="">
                      <div className="">
                        <button
                          onClick={() => handleDeleteBid(`${bid?._id}`)}
                          disabled={bid?.status === "confirmed"}
                          className="btn btn-outline btn-error disabled:cursor-not-allowed"
                        >
                          Remove Bid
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
    </div>
  );
};

export default MyBids;
