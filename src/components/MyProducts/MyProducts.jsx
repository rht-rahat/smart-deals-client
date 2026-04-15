import React, { use, useEffect, useState } from "react";
import { AuthContext } from "../../context/AuthContext";
import Swal from "sweetalert2";

const MyProducts = () => {
  const { user } = use(AuthContext);
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch(`http://localhost:3000/products?email=${user?.email}`, {
      headers: {
        authorization: `Bearer ${user?.accessToken}`
      }
    })
      .then((res) => res.json())
      .then((data) => {
        console.log(data);
        setProducts(data);
      });
  }, [user?.email]);

  const handleDeleteProduct = (id) => {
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
        fetch(`http://localhost:3000/products/${id}`, {
          method: "DELETE",
        })
          .then((res) => res.json())
          .then((data) => {
            console.log("after deleted", data);
            if (data.deletedCount) {
              Swal.fire({
                title: "Deleted!",
                text: "Your product has been deleted.",
                icon: "success",
              });
              const remainingProducts = products.filter(product => product?._id !== id)
              setProducts(remainingProducts)
            }
          });
    });
  };

  return (
    <div>
      <div className="bg-base-300 h-dvh">
        <div className="max-w-7xl mx-auto">
          <h3 className="text-5xl text-center text-[#001931] font-bold py-5">
            My Product: <span className="text-gradient">{products?.length}</span>
          </h3>

          {/* bids Table */}

          <div>
            <div className="overflow-x-auto ">
              <table className="table bg-white ">
                {/* head */}
                <thead>
                  <tr>
                    <th>SL No</th>
                    <th>Product</th>
                    <th>Seller</th>
                    <th>product Price</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {/* row 1 */}

                  {products.map((product, index) => (
                    <tr key={product._id}>
                      <th>
                        <label>{index + 1}</label>
                      </th>
                      <td>
                        <div className="flex items-center gap-3">
                          <div className="avatar">
                            <div className="mask mask-squircle h-12 w-12">
                              <img
                                src={product?.image}
                                alt="Avatar Tailwind CSS Component"
                              />
                            </div>
                          </div>
                          <div>
                            <div className="font-bold"> {product?.title}</div>
                            <div className="text-sm opacity-50">
                              ${product?.price_min} - {product?.price_max}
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
                                src={product?.seller_image}
                              />
                            </div>
                          </div>
                          <div>
                            <div className="font-bold">
                              {" "}
                              {product?.seller_name}
                            </div>
                            <div className="text-sm opacity-50">
                              {product?.email}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td>{product?.price_max}</td>
                      <td>
                        <div
                          className={`badge badge-soft ${product?.status === "confirmed" ? "badge-success" : product?.status === "pending" ? "badge-warning" : "badge-error"}`}
                        >
                          {product?.status}
                        </div>
                      </td>
                      <th className="">
                        <div className="">
                          <button
                            onClick={() =>
                              handleDeleteProduct(`${product?._id}`)
                            }
                            disabled={product?.status === "sold"}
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
    </div>
  );
};

export default MyProducts;
