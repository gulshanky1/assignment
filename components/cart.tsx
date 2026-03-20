"use client"
import { useSelector } from "react-redux";
import { RootState } from "@/store/cartStore";
import { CartItem } from "@/store/cartSlice";
import CartCard from "./common/cartCard";
import { Button } from "./ui/button";
import Link from "next/link";




export default function Cart() {

    const cartItems: CartItem[] = useSelector(
        (state: RootState) => state.cart.items
    );

    const length = cartItems.length;



    const totalPrice = cartItems.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );
    const tax = 63.84;
    const shippingcharge = 0.00;
    const finalprice = tax + shippingcharge + totalPrice;

    return (
        <>
            <div className=" max-w-7xl  p-7">
                <h1 className="text-2xl ">Shopping Cart</h1>
                <h5 className="pb-2 ">Review and manage your cart</h5>
                <div className="flex flex-col lg:flex-row gap-8 lg:gap-38">
                    <div className="border w-170 p-5">
                        <h2 className="pb-4 text-lg">Cart #{length} items</h2>

                        {cartItems.length === 0 ? (
                            <p className="text-gray-500">Your cart is empty.</p>
                        ) : (
                            <div className="grid grid-cols-1 gap-2 max-h-80 ml-4 overflow-y-auto no-scrollbar">
                                {cartItems.map((item) => (
                                    <CartCard key={item.id} product={item} />
                                ))}
                            </div>
                        )}
                    </div>
                    <div className="border p-5 w-100 h-80 rounded shadow-md">
                        <h2 className="pb-4 text-xl">OrderSummery</h2>
                        <div className="flex justify-between items-center py-1">
                            <label>Subtotal</label><p>₹{totalPrice}</p>
                        </div>
                        <div className="flex justify-between items-center py-1">
                            <label>Shipping</label><p>₹{shippingcharge}</p>
                        </div>
                        <div className="flex justify-between items-center py-1">
                            <label>Tax</label><p>₹{tax}</p>
                        </div>
                        <hr />
                        <div className="flex justify-between items-center py-1">
                            <label>Total</label><p>₹{finalprice.toFixed(2)}</p>
                        </div>

                        <div className="flex flex-col py-1 gap-2">
                            <Button className="cursor-pointer">Proceed to Checkout</Button>
                           <Button asChild variant="secondary" className="cursor-pointer">
                             <Link href="/products">Continue Shopping</Link>
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}