import { Suspense } from "react";
import Banner from "./Banner";
import RecentProduct from "./RecentProduct";

const productPromise = fetch("http://localhost:3000/recentProducts").then(res => res.json())
const Home = () => {
  return (
    <div>
      <Banner />
       <Suspense fallback={<p>Loading products...</p>}>
        <RecentProduct productPromise={productPromise} />
      </Suspense>
    </div>
  );
};

export default Home;
