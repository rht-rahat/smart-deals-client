import React from 'react';
import { useLoaderData } from 'react-router';
import ProductCard from '../Home/ProductCard';

const AllProducts = () => {
  const products = useLoaderData()
  return (
    <div className="max-w-7xl mx-auto py-20 bg-[#FFFFFF]">
      <h2 className="text-4xl font-bold text-center py-5">
        All <span className="text-gradient">Products {products.length}</span>
      </h2>

      <div className="grid gird-cols-1 lg:grid-cols-3 gap-5 justify-between">
        {products.map(product => <ProductCard product={product} key={product._id}/>)}
      </div>
    </div>
  );
};

export default AllProducts;