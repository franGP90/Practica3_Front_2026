'use client'

import { ProductResponse, ProductType } from "@/types";
import { createContext, ReactNode, useContext, useEffect, useState } from "react";
import { api } from "@/lib/axios";

type ProductListContextType = {
    productList: ProductType[];
    addProduct: (item: ProductType) => void;
    deleteProduct: (item: ProductType) => void;
}

const ProductListContext = createContext<ProductListContextType | null>(null);

export const ProductListProvider = ({children}: {children: ReactNode}) => {
    const [productList, setProductList] = useState<ProductType[]>([]);
    const [error, setError] = useState<String>();
    const [loading, setLoading] = useState<boolean>(true);

    useEffect(()=>{
        const stored = localStorage.getItem('list');
        if(stored) {
            setProductList(JSON.parse(stored));
        }
    },[]);

    useEffect(()=>{
        localStorage.setItem('list', JSON.stringify(productList));
    }, [productList]);

    useEffect(() => {
        fetchProducts();
    },[])

    const fetchProducts =  async () => {
     setLoading(true);
     await api
       .get<{ products: ProductType[]}>('')
       .then((e) => {
         setProductList(e.data.products);
       })
       .catch((e) => {
         setError(`Error al obtener los datos: ${e}`);
       })
       .finally(() => {
         setLoading(false);
       });

    }

    const addProduct = (item: ProductType) => {
        setProductList([...productList, item])
    };
    
    const deleteProduct = (item: ProductType) => {
        setProductList(productList.filter(x => x !== item))
    }

    return (
        <ProductListContext.Provider value={{productList, addProduct, deleteProduct}}>
            {children}
        </ProductListContext.Provider>
    )
};

export const useProductList = () => {
    const context = useContext(ProductListContext);
    if(!context){
        throw new Error("Estás fuera del proveedor")
    }
    return context;
}