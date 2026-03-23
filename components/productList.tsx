"use client";
import ProductCard from "@/components/common/productCard";
import { Product } from "@/types/product-types";
import FilterControls from "./common/filter";
import { useState, useEffect, useCallback } from "react";
import { useAppSelector } from "@/store/hooks";
import { RootState } from "@/store/cartStore";
import Navbar from "@/components/common/navBar";


export default function ProductList({
    initialProducts,
}: {
    initialProducts: Product[];
}) {
    const [filteredProducts, setFilteredProducts] = useState<Product[]>(initialProducts);
    const [search, setSearch] = useState("");
    const [autocompleteSuggestions, setAutocompleteSuggestions] = useState<Product[]>([]);
    const [showAutocomplete, setShowAutocomplete] = useState(false);
    const [debounceTimer, setDebounceTimer] = useState<NodeJS.Timeout | null>(null);
    const [searchCategory, setSearchCategory] = useState<string | null>(null);

    // Debounced search function
    const performSearch = useCallback((term: string) => {
        if (term === "") {
            setFilteredProducts(initialProducts);
            setSearchCategory(null);
            setAutocompleteSuggestions([]);
            setShowAutocomplete(false);
        } else {
            // Generate autocomplete suggestions (limit to 5) but don't filter products yet
            const suggestions = initialProducts
                .filter(
                    (product) =>
                        product.title.toLowerCase().includes(term) ||
                        product.category.toLowerCase().includes(term)
                )
                .slice(0, 5);

            setAutocompleteSuggestions(suggestions);
            setShowAutocomplete(suggestions.length > 0 && term.length > 0);
        }
    }, [initialProducts]);

    // Handle search input with debouncing
    const handleSearchChange = (value: string) => {
        setSearch(value);

        // Clear previous timer
        if (debounceTimer) {
            clearTimeout(debounceTimer);
        }

        // Set new timer for debounced search (300ms delay)
        const timer = setTimeout(() => {
            const term = value.trim().toLowerCase();
            performSearch(term);
        }, 300);

        setDebounceTimer(timer);
    };

    // Handle autocomplete suggestion click
    const handleAutocompleteSuggestionClick = (product: Product) => {
        setSearch(product.title);
        setShowAutocomplete(false);
        // Store the category from search for filter controls to use
        setSearchCategory(product.category);
        // Filter products by the clicked product's category
        const filtered = initialProducts.filter(
            (p) => p.category.toLowerCase() === product.category.toLowerCase()
        );
        setFilteredProducts(filtered);
    };

    // Cleanup timer on unmount
    useEffect(() => {
        return () => {
            if (debounceTimer) {
                clearTimeout(debounceTimer);
            }
        };
    }, [debounceTimer]);

    return (
        <>
            <div className="pt-20">
                <Navbar
                    search={search}
                    onSearchChange={handleSearchChange}
                    allProducts={initialProducts}
                    autocompleteSuggestions={autocompleteSuggestions}
                    onAutoCompleteSuggestionClick={handleAutocompleteSuggestionClick}
                    showAutocomplete={showAutocomplete}
                />

                <FilterControls
                    initialProducts={initialProducts}
                    searchCategory={searchCategory}
                    onProductsChange={setFilteredProducts}
                />

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 p-3 md:gap-6 md:p-6">
                    {filteredProducts.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </div>
        </>
    );
}
