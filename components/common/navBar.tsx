"use client"
import { RootState } from "@/store/cartStore";
import { useAppSelector } from "@/store/hooks";
import Link from "next/link";
import { useState } from "react";
import { Product } from "@/types/product-types";

interface NavbarProps {
    search?: string;
    onSearchChange?: (value: string) => void;
    allProducts?: Product[];
    autocompleteSuggestions?: Product[];
    onAutoCompleteSuggestionClick?: (product: Product) => void;
    showAutocomplete?: boolean;
}

export default function Navbar({
    search = "",
    onSearchChange,
    allProducts = [],
    autocompleteSuggestions = [],
    onAutoCompleteSuggestionClick,
    showAutocomplete = false,
}: NavbarProps) {

    const totalQuantity = useAppSelector((state: RootState) => state.cart.totalQuantity);

    return (
        <>
            <div className="fixed top-0 left-0 right-0 bg-white shadow z-50">
                <div className="max-w-7xl flex items-center justify-between gap-3 px-3 py-4 mx-auto">
                    <h3 className="text-lg font-semibold">E‑Commerce</h3>
                    <div className="flex items-center gap-3 w-full sm:w-auto flex-1 sm:flex-none">
                        {onSearchChange && (
                            <div className="relative flex-1 sm:flex-none">
                                <input
                                    type="text"
                                    placeholder="Search…"
                                    value={search}
                                    onChange={(e) => onSearchChange(e.target.value)}
                                    className="w-full sm:w-48 px-4 py-2 text-sm border rounded"
                                />
                                {showAutocomplete && autocompleteSuggestions.length > 0 && (
                                    <div className="absolute top-full left-0 right-0 bg-white border border-t-0 rounded-b shadow-lg z-10 max-h-64 overflow-y-auto">
                                        {autocompleteSuggestions.map((product) => (
                                            <div
                                                key={product.id}
                                                onClick={() => onAutoCompleteSuggestionClick?.(product)}
                                                className="px-4 py-2 hover:bg-gray-100 cursor-pointer border-b last:border-b-0 text-sm"
                                            >
                                                <div className="font-semibold text-gray-800">{product.title}</div>
                                                <div className="text-xs text-gray-500">{product.category}</div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        )}
                        <Link href={"/cart"}>
                            <button
                                className="flex h-10 w-10 items-center justify-center rounded-full cursor-pointer hover:bg-gray-100 transition"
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
                                    <span className="absolute pl-7 pb-6 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                                        {totalQuantity}
                                    </span>
                                )}
                            </button>
                        </Link>
                    </div>
                </div>
            </div>
        </>
    )
}