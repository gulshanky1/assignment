"use client"
import { RootState } from "@/store/cartStore";
import { useAppSelector } from "@/store/hooks";





export default function Navbar() {

    const totalQuantity = useAppSelector((state: RootState) => state.cart.totalQuantity);

    return (
        <>
            <div className="fixed top-0 left-0 right-0 bg-white shadow z-50">
                <div className=" max-w-7xl flex sm:flex-row  items-center justify-between gap-3 px-3 py-4 ">
                    <h3 className="text-lg font-semibold ">E‑Commerce</h3>
                    <div className="">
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
                    </div>
                </div>
            </div>
        </>

    )
}