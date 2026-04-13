import React, { use } from "react";
import ProductCard from "./ProductCard";
import { Link } from "react-router";

const RecentProduct = ({productPromise}) => {

  const products = use(productPromise)
  
  return (
    <div className="max-w-7xl mx-auto py-20 bg-[#FFFFFF]">
      <h2 className="text-4xl font-bold text-center py-5">
        Recent <span className="text-gradient">Product {products.length}</span>
      </h2>

      <div className="grid gird-cols-1 lg:grid-cols-3 gap-5 justify-between">
        {products.map(product => <ProductCard product={product} key={product._id}/>)}
        
      </div>
      <div className="py-10 text-center">
        <Link to="/allProducts" className="btn py- btn-gradient">
        Show All
      </Link>
      </div>
    </div>
  );
};

export default RecentProduct;
