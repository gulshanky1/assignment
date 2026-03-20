"use client";
import ProductCard from "@/components/common/productCard";
import { Product } from "@/types/product-types";
import FilterControls from "./common/filter";
import { useState } from "react";
import { useAppSelector } from "@/store/hooks";
import { RootState } from "@/store/cartStore";
import Link from "next/link";


export default function ProductList({
    initialProducts,
}: {
    initialProducts: Product[];
}) {
    const [filteredProducts, setFilteredProducts] = useState<Product[]>(initialProducts);
    const totalQuantity = useAppSelector((state: RootState) => state.cart.totalQuantity);
    const [search, setSearch] = useState("")

    const Search = (value: string) => {
    setSearch(value);

    const term = value.trim().toLowerCase();

    if (term === "") {
      setFilteredProducts(initialProducts);
    } else {
      const result = initialProducts.filter(
        (product) =>
          product.title.toLowerCase().includes(term) ||
          product.category.toLowerCase().includes(term) ||
          product.description.toLowerCase().includes(term)
      );
      setFilteredProducts(result);
    }
  };


    return (
        <>
            <div className="max-w-7xl flex flex-col sm:flex-row items-center justify-between gap-6 p-4">
                <h3 className="text-lg font-semibold ">e‑commerce</h3>
                <div className="flex items-center gap-3 w-full sm:w-auto">

                    <div className="relative flex-1 sm:flex-none">
                        <input
                            type="text"
                            placeholder="Search…"
                            value={search} 
                            onChange={(e) => Search(e.target.value)}
                            className="w-full sm:w-48 px-4 py-2 text-sm border rounded "
                        />
                    </div>

                   <Link href={"/cart"}>
                    <button
                        className="flex h-10 w-10 items-center justify-center rounded-full cursor-pointer"
                        aria-label="Shopping cart"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="w-5 h-5"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0v2"
                            />
                        </svg>
                        {totalQuantity > 0 && (
                            <span className="absolute pl-7 pb-6">
                                {totalQuantity}
                            </span>
                        )}
                    </button>
                    </Link>
                </div>
            </div>
            <FilterControls
                initialProducts={initialProducts}
                onProductsChange={setFilteredProducts}
            />

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 p-3 md:gap-6 md:p-6">
                {filteredProducts.map((product) => (
                    
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        </>
    );
}
