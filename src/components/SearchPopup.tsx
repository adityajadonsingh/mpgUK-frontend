"use client";

import { Category, Product } from "@/types";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

export default function SearchPopup({
  isOpen,
  onClose,
  products,
  categories,
}: {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  categories: Category[];
}) {
  const popupRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const [query, setQuery] = useState("");

  const handleClose = useCallback(() => {
    setQuery("");
    onClose();
  }, [onClose]);

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        popupRef.current &&
        !popupRef.current.contains(event.target as Node)
      ) {
        handleClose();
      }
    }

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen, handleClose]);

  const { filteredProducts, filteredCategories } = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    if (!normalizedQuery) {
      return {
        filteredProducts: [],
        filteredCategories: [],
      };
    }

    return {
      filteredProducts: products.filter((product) =>
        product.name.toLowerCase().includes(normalizedQuery),
      ),
      filteredCategories: categories.filter((category) =>
        category.category_name.toLowerCase().includes(normalizedQuery),
      ),
    };
  }, [query, products, categories]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-start justify-center pt-20 backdrop-blur-[2px] bg-[#00000038]">
      <div
        ref={popupRef}
        className="bg-white lg:w-5/12 md:w-7/12 w-11/12 mx-auto p-6 rounded shadow-md animate-slide-down relative"
      >
        <button
          onClick={handleClose}
          className="absolute top-2 right-3 cursor-pointer text-gray-500 hover:text-gray-700"
          aria-label="Close search"
        >
          <i className="bi bi-x-lg"></i>
        </button>

        <h2 className="text-lg mb-4 font-semibold">Search</h2>

        <div className="flex relative">
          <input
            ref={inputRef}
            type="text"
            placeholder="Search..."
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="flex-grow border lg:w-9/12 sm:w-8/12 w-8/12 border-gray-300 px-4 py-2 rounded-l"
          />
          <button
            type="button"
            className="bg-[#f36c23] lg:w-3/12 sm:w-4/12 w-4/12 hover:bg-[#c09d68] cursor-pointer text-white px-4 py-2 rounded-r"
          >
            Search
          </button>
        </div>

        {query && (
          <div
            className="mt-3 max-h-64 overflow-y-auto custom-scrollbar"
            data-lenis-prevent
          >
            {filteredCategories.length > 0 || filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 gap-y-4">
                <div className="border-gray-200 border rounded shadow">
                  <h3 className="px-3 py-2 font-semibold text-sm text-gray-600 bg-gray-100">
                    Categories
                  </h3>

                  {filteredCategories.length > 0 ? (
                    filteredCategories.map((category) => (
                      <Link
                        key={category.id}
                        href={`/product-category/${category.category_name
                          .toLowerCase()
                          .replace(/ /g, "-")}/`}
                        className="block px-3 py-2 capitalize hover:bg-gray-50 text-sm"
                        onClick={handleClose}
                      >
                        {category.category_name}
                      </Link>
                    ))
                  ) : (
                    <p className="px-3 py-2 text-sm text-gray-400">
                      No categories
                    </p>
                  )}
                </div>

                <div className="border-gray-200 border rounded shadow">
                  <h3 className="px-3 py-2 font-semibold text-sm text-gray-600 bg-gray-100">
                    Products
                  </h3>

                  {filteredProducts.length > 0 ? (
                    filteredProducts.map((product) => (
                      <Link
                        key={product.id}
                        href={`/product-category/${product.category
                          .replace(/ /g, "-")
                          .toLowerCase()}/${product.slug}`}
                        className="block px-3 py-2 capitalize hover:bg-gray-50 text-sm"
                        onClick={handleClose}
                      >
                        {product.name}
                      </Link>
                    ))
                  ) : (
                    <p className="px-3 py-2 text-sm text-gray-400">
                      No products
                    </p>
                  )}
                </div>
              </div>
            ) : (
              <p className="mt-3 text-sm text-gray-500">No results found</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
