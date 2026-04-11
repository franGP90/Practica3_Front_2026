
'use client'
import Image from "next/image";
import  './page.css'
import { useProductList } from "@/context/catalogContext";
import ProductCard from "./components/productCard/page";

const Home = () => {

  const {productList} = useProductList();

  return (
    <div className="page">
      {productList && productList.map((p) => <ProductCard key={p.title} product={p}></ProductCard>)}
    </div>
  );
}

export default Home;