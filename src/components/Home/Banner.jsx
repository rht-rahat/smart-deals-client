import React from 'react';
import right from "../../assets/bg-hero-right.png";
import left from "../../assets/bg-hero-left.png";
import { Link } from "react-router";
const Banner = () => {
  return (
    <div className="flex justify-center items-center bg-[#9F62F2]/15 relative py-25">
      <div className="absolute top-0 left-0">
        <img src={left} alt="" />
      </div>
      <div className="absolute top-0 right-0">
        <img src={right} alt="" />
      </div>
      <div>
        <div className="space-y-2">
          <h1 className="text-4xl lg:text-5xl font-bold text-center">
            Deal your <span className="text-gradient">Products</span> <br /> in
            a <span className="text-gradient">Smart</span> way !
          </h1>
          <p className="text-center px-2 lg:px-2 lg:text-xl text-[#627382]">
            SmartDeals helps you sell, resell, and shop from trusted local
            sellers — all in one place!
          </p>
        </div>
        <div className="py-10 flex justify-center">
          <div className="join text-center lg:w-lg">
            <input
              className="input join-item w-full rounded-l-2xl"
              placeholder="search For Products, Categories..."
            />
            <button className="btn join-item rounded-r-full btn-primary">
              Search
            </button>
          </div>
        </div>
        <div className="flex justify-center gap-5">
          <Link to="/allProducts" className="btn btn-gradient">
            Watch All Products
          </Link>
          <Link
            to="/createProduct"
            className="btn btn-outline btn-primary hover:bg-transparent text-gradient"
          >
            Post an Product
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Banner;