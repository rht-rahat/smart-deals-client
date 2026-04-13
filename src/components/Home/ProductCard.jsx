import React from "react";
import { Link } from "react-router";

const ProductCard = ({ product }) => {
  const {_id, title, image, price_min, price_max } = product;
  return (
    <div className="p-4 shadow-lg">
      <div className="">
        <img className="rounded-lg aspect-3/2.5" src={image} alt="" />
      </div>
      <div className="py-1 space-y-1">
        <p className="text-2xl text-[#001931]">{title}</p>
        <p className="text-primary">
          ${price_min} - {price_max}
        </p>
      </div>
      <Link
        to={`/product/${_id}`}
        className="btn w-full btn-outline btn-primary hover:bg-transparent text-gradient"
      >
        View Details
      </Link>
    </div>
  );
};

export default ProductCard;
