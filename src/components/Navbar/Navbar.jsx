import React, { useContext } from "react";
import { Link, NavLink } from "react-router";
import { AuthContext } from "../../context/AuthContext";
import Swal from "sweetalert2";

const Navbar = () => {
  const { user, loading, logOut } = useContext(AuthContext);

  console.log("image", user?.photoURL);

  // if (loading) {
  //   return <span className="loading loading-bars loading-xl"></span>;
  // }

  const handleLogOut = () => {
    logOut().then(() => {
      Swal.fire({
        position: "center",
        icon: "success",
        title: "Successfully Logout",
        showConfirmButton: false,
        timer: 1500,
      });
    });
  };
  const links = (
    <>
      <li className="font-medium">
        <NavLink
          className={({ isActive }) => ` ${isActive ? "underline " : ""}`}
          to="/"
        >
          Home
        </NavLink>
      </li>
      <li className="font-medium">
        <NavLink
          className={({ isActive }) => ` ${isActive ? "underline" : ""}`}
          to="/allProducts"
        >
          All Products
        </NavLink>
      </li>
      {user && (
        <>
          <li className="font-medium">
            <NavLink
              className={({ isActive }) => `${isActive ? "underline" : ""}`}
              to="/myProducts"
            >
              My Products
            </NavLink>
          </li>

          <li className="font-medium">
            <NavLink
              className={({ isActive }) => `${isActive ? "underline" : ""}`}
              to="/myBids"
            >
              My Bids
            </NavLink>
          </li>

          <li className="font-medium">
            <NavLink
              className={({ isActive }) => `${isActive ? "underline" : ""}`}
              to="/createProduct"
            >
              Create Product
            </NavLink>
          </li>
        </>
      )}
    </>
  );

  return (
    <div className="bg-base-100 shadow-sm border-b-2 border-primary">
      <div className="navbar max-w-7xl mx-auto ">
        <div className="navbar-start ">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {" "}
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />{" "}
              </svg>
            </div>
            <ul
              tabIndex="-1"
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              {links}
            </ul>
          </div>
          <Link to="/" className="text-3xl font-bold">
            Smart<span className=" text-gradient ">Deal</span>
          </Link>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1">{links}</ul>
        </div>

        {user ? (
          <div className="navbar-end flex gap-2">
            <div className="dropdown dropdown-end">
              <div
                tabIndex={0}
                role="button"
                className="btn btn-ghost btn-circle avatar"
              >
                {user?.photoURL ? (
                  <div className="w-10 rounded-full">
                    <img alt="user_photos" src={user?.photoURL} />
                  </div>
                ) : (
                  <div className="avatar avatar-placeholder">
                    <div className="bg-primary text-neutral-content w-8 rounded-full">
                      <span className="text-lg">{user?.displayName?.charAt(0).toUpperCase()}</span>
                    </div>
                  </div>
                )}
              </div>
              <ul
                tabIndex="-1"
                className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
              >
                <li>
                  <button onClick={handleLogOut}>Logout</button>
                </li>
              </ul>
            </div>
          </div>
        ) : (
          <div className="navbar-end flex gap-2">
            <Link
              to="/login"
              className="btn btn-outline btn-primary hover:bg-transparent text-gradient"
            >
              Login
            </Link>
            <Link to="/register" className="btn btn-gradient">
              Register
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default Navbar;
