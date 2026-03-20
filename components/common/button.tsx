"use client"
import { Button } from "@/components/ui/button";

import {
  addToCart,
  increaseQuantity,
  decreaseQuantity,
} from "@/store/cartSlice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { Product } from "@/types/product-types";
import Link from "next/link";


interface ButtonsProps {
  product: Product;
}

export default function Buttons({ product }: ButtonsProps) {
  const dispatch = useAppDispatch();

  
  const cartItem = useAppSelector((state) =>
    state.cart.items.find((item) => item.id === product.id)
  );

  
  const handleAdd = () => {
    dispatch(addToCart({ ...product, quantity: 1 }));
  };

  const handleIncrease = () => {
    dispatch(increaseQuantity(product.id));
  };

  const handleDecrease = () => {
    dispatch(decreaseQuantity(product.id));
  };

  return (
    <div className="flex flex-row gap-3 items-center">
      
      {!cartItem ? (
        <Button
          className="w-25 sm:w-auto text-sm cursor-pointer border rounded"
          onClick={handleAdd}
        >
          ADD TO CART
        </Button>
      ) : (
        
        <div className="  w-25  sm:w-auto text-sm flex items-center gap-3 border rounded ">
          <button
            className=" w-7 flex items-center justify-center cursor-pointer"
            onClick={handleDecrease}
          >
            -
          </button>

          <span className="w-8 text-center">{cartItem.quantity}</span>

          <button
            className="w-7  text-lg flex items-center justify-center cursor-pointer"
            onClick={handleIncrease}
          >
            +
          </button>
        </div>
      )}
     <Link href={"/cart"}>
      
      <Button  onClick={handleAdd} className="w-full sm:w-auto text-sm cursor-pointer border rounded">
        BUY NOW
      </Button>
      </Link>
    </div>
  );
}