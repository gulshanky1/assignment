"use client"
import Image from "next/image";
import { useDispatch, useSelector } from 'react-redux';
import {
  addToCart,
  increaseQuantity,
  decreaseQuantity,
  CartItem,
} from "@/store/cartSlice"
import { RootState } from "@/store/cartStore";
import Link from "next/link";
import { Product } from "@/types/product-types";

export interface Props {
  product: Product;
}

export default function ProductCard({ product }: Props) {

  const dispatch = useDispatch();


  const cartItem = useSelector((state: RootState) =>
  state.cart.items.find((item: CartItem) => item.id === product.id)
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




  const renderStars = (rate: number) => {
    return [1, 2, 3, 4, 5].map((star) => (
      <span
        key={star}
        className={`text-lg ${rate >= star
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
    <div className="border rounded p-2 shadow  bg-white">

      <Link key={product.id} href={`/products/${product.id}`}>
  

      <div className="relative w-full h-30 sm:h-48 cursor-pointer">
        <Image
          src={product.image}
          alt={product.title}
          fill
          className="object-contain"
          unoptimized
        />
      </div>
      </Link>


      <div className="mt-3 space-y-1">

        <Link key={product.id} href={`/products/${product.id}`}>
        <h2 className="text-sm text-black line-clamp-1">
          {product.title}
        </h2>
        </Link>

        <p className="text-xs text-black capitalize">
          {product.category}
        </p>

        <label>Descripption</label>
        <p className="text-xs text-black line-clamp-2">
          {product.description}
        </p>


        <div className="flex flex-col gap-1 mt-auto">
          <div className="flex items-center gap-1">
            <div className="flex">{renderStars(product.rating.rate)}</div>
            <span className="text-xs text-gray-500">
              ({product.rating.count})
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between mt-3">

          
          <span className="text-sm h-6 font-semibold text-black">
            ₹{product.price.toFixed(2)}
          </span>

          
          {cartItem ? (
            <div className="flex items-center h-7 bottom-3 border rounded-lg overflow-hidden">

              <button
                onClick={handleDecrease}
                className="px-2 py-2 text-sm text-black cursor-pointer"
              >
                -
              </button>

              <span className="px-3 text-sm font-medium  text-black ">
                {cartItem.quantity}
              </span>

              <button
                onClick={handleIncrease}
                className="px-2 text-sm py-2 text-black  cursor-pointer"
              >
                +
              </button>

            </div>
          ) : (
            <button
              onClick={handleAdd}
              className=" text-sm bg-black text-white  px-7 py-1 rounded-lg cursor-pointer"
            >
              Add
            </button>
          )}

        </div>

      </div>
    </div>

  );
}