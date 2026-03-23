
"use client";

import { useState, useMemo, useEffect } from "react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Product } from "@/types/product-types";




interface FilterControlsProps {
  initialProducts: Product[];
  searchCategory?: string | null;
  onProductsChange: React.Dispatch<React.SetStateAction<Product[]>>;
}


export default function FilterControls({ initialProducts, searchCategory, onProductsChange }: FilterControlsProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [sortBy, setSortBy] = useState<string>("default");
  

  const categories = useMemo(() => {
    const unique = ["all", ...new Set(initialProducts.map((p) => p.category))];
    return unique.sort();
  }, [initialProducts]);

  // Reset selected category when search category changes
  useEffect(() => {
    setSelectedCategory("all");
  }, [searchCategory]);

  useEffect(() => {
    // If searchCategory is set, use it as the base products
    let baseProducts = initialProducts;
    if (searchCategory) {
      baseProducts = initialProducts.filter(
        (product) => product.category.toLowerCase() === searchCategory.toLowerCase()
      );
    }

    let result = [...baseProducts];

    if (selectedCategory !== "all") {
      result = result.filter((product) => product.category === selectedCategory);
    }

    switch (sortBy) {
      case "price-low-high":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-high-low":
        result.sort((a, b) => b.price - a.price);
        break;
      case "rating-high":
        result.sort((a, b) => (b.rating?.rate || 0) - (a.rating?.rate || 0));
        break;
      case "name-a-z":
        result.sort((a, b) => a.title.localeCompare(b.title));
        break;
      case "name-z-a":
        result.sort((a, b) => b.title.localeCompare(a.title));
        break;
      default:
        break;
    }

    onProductsChange(result);
  }, [initialProducts, selectedCategory, sortBy, searchCategory]);
  return (
    <div className="bg-white  w-full p-3 mb-4">
      

      <div className="flex gap-3 sm:gap-50 lg:gap-170 justify-between ">
        
        <div className="flex-1 min-w-0">
          <label className="  text-sm  text-black  pr-1 mb-3 sm:pr-2">
            Filter by Category
          </label>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="w-30   sm:w-40 px-2 sm:px-4 py-2 text-sm  text-left bg-white border rounded">
                {selectedCategory === "all" ? "All Categories" : selectedCategory}
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-40 bg-white text-xs sm:text-sm ">
              <DropdownMenuLabel>Select Category</DropdownMenuLabel>
              <DropdownMenuSeparator />

              {categories.map((category) => (
                <DropdownMenuItem key={category} onSelect={() => setSelectedCategory(category)}>
                  {category}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        
        <div className="flex-1 sm:flex  min-w-0">
          <div className="">
            <label className=" text-sm  text-black mb-3 pr-1">Sort By</label>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className=" w-30   sm:w-40 px-2 sm:px-4 py-2 text-left text-sm  border bg-white  cursor-pointer rounded">
                  {sortBy === "default" ? "Recommended" : (
                    sortBy === "price-low-high" ? "Price: Low to High" :
                      sortBy === "price-high-low" ? "Price: High to Low" :
                        sortBy === "rating-high" ? "Highest Rating" :
                          sortBy === "name-a-z" ? "Name: A–Z" :
                            "Name: Z–A"
                  )}
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-40 bg-white  ">
                <DropdownMenuLabel>Sort Options</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onSelect={() => setSortBy("price-low-high")}>
                  Price: Low to High
                </DropdownMenuItem>
                <DropdownMenuItem onSelect={() => setSortBy("price-high-low")}>
                  Price: High to Low
                </DropdownMenuItem>
                <DropdownMenuItem onSelect={() => setSortBy("rating-high")}>
                  Highest Rating
                </DropdownMenuItem>
                <DropdownMenuItem onSelect={() => setSortBy("name-a-z")}>
                  Name: A–Z
                </DropdownMenuItem>
                <DropdownMenuItem onSelect={() => setSortBy("name-z-a")}>
                  Name: Z–A
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          
          <button
            onClick={() => {
              setSelectedCategory("all");
              setSortBy("default");
            }}
            className="  text-black cursor-pointer ml-2 "
          >
            Clear Filters
          </button>
        </div>

      </div>
    </div>
  )
 
}
