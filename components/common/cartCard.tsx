"use client"

import Image from "next/image";
import { useDispatch, useSelector } from "react-redux";
import {
  addToCart,
  increaseQuantity,
  decreaseQuantity,
  CartItem,
  removeFromCart
} from "@/store/cartSlice";
import { RootState } from "@/store/cartStore";
import Link from "next/link";

export interface Rating {
  rate: number;
  count: number;
}

export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: Rating;
}

export interface Props {
  product: Product;
}

export default function CartCard({ product }: Props) {
  const dispatch = useDispatch();

  const cartItem = useSelector((state: RootState) =>
    state.cart.items.find((item: CartItem) => item.id === product.id)
  );

  const handleAdd = () => dispatch(addToCart({ ...product, quantity: 1 }));
  const handleIncrease = () => dispatch(increaseQuantity(product.id));
  const handleDecrease = () => dispatch(decreaseQuantity(product.id));
  const handleRemove = () => dispatch(removeFromCart(product.id))

  const renderStars = (rate: number) => {
    return [1, 2, 3, 4, 5].map((star) => (
      <span
        key={star}
        className={`text-sm ${rate >= star
          ? "text-yellow-400"
          : rate >= star - 0.5
            ? "text-yellow-400"
            : "text-gray-300"
          }`}
      >
        ★
      </span>
    ));
  };

  return (
    <div className="flex flex-row border gap-4 w-150 p-2 h-30 rounded">
      <div className="flex flex-row gap-2 ">
      
      <Link href={`/products/${product.id}`} className="flex-shrink-0 w-20 sm:w-28 h-28 sm:h-20 relative">
        <Image
          src={product.image}
          alt={product.title}
          fill
          className="object-contain"
          unoptimized
        />
      </Link>
      

      
      <div className="flex flex-col flex-1 gap-2 w-50">
        <Link href={`/products/${product.id}`}>
          <h2 className="text-sm sm:text-base font-semibold line-clamp-1">
            {product.title}
          </h2>
        </Link>

        
        <p className="text-xs sm:text-sm text-gray-700 line-clamp-2">
          {product.description}
        </p>
        <div className="flex items-center gap-1">
          <p className="text-xs sm:text-sm text-gray-600 capitalize">
          {product.category}
        </p>
          <div className="flex">{renderStars(product.rating.rate)}</div>
          <span className="text-xs text-gray-500">
            ({product.rating.count})
          </span>
        </div>

        
       </div>
       
        <div className=" pl-48 sm:pl-40">
          
         
          <span className="text-sm sm:text-base font-semibold pl-8">
            ₹{product.price.toFixed(2)}
          </span>

          
          {cartItem ? (
            <div className="flex items-center  border rounded-lg overflow-hidden">
              <button
                onClick={handleDecrease}
                className="px-3 py-1 text-sm   cursor-pointer"
              >
                -
              </button>

              <span className="px-3 text-sm w-2  font-medium ">
                {cartItem.quantity}
              </span>

              <button
                onClick={handleIncrease}
                className="px-3 py-1 text-sm    cursor-pointer"
              >
                +
              </button>
            </div>
          ) : (
            <button
              onClick={handleAdd}
              className="bg-black text-white px-4 py-1 rounded-lg text-sm hover:bg-gray-800 transition"
            >
              Add
            </button>
          )}
          <button onClick={handleRemove} className="pl-5 pt-1 cursor-pointer text-red-400">remove</button>
        </div>
      </div>
    </div>
  );
}