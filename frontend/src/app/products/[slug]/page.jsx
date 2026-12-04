
"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";

export default function ProductDetails() {
  const { slug } = useParams();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchProduct() {
      try {
        const res = await fetch(
          `http://localhost:5000/api/products/${encodeURIComponent(slug)}`
        );

        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.message || "Product not found");
        }

        setProduct(data.product || data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    if (slug) fetchProduct();
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading product...
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <h1 className="text-3xl font-semibold">Product Not Found</h1>
        <p>{error}</p>
        <Link href="/products" className="underline">
          Back to Shop
        </Link>
      </div>
    );
  }

  const image =
    product.images?.find((img) => img.isPrimary)?.url ||
    product.images?.[0]?.url ||
    "/placeholder.png";

  return (
    <main className="min-h-screen bg-white px-5 py-12">
      <div className="max-w-6xl mx-auto">
    <div className=" flex gap-4">
            <Link
  href="/"
  className="inline-flex items-center gap-2 rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-800 transition hover:bg-black hover:text-white"
>
  <span>←</span>
  Home
</Link>

        <Link href="/products" 
  className="inline-flex items-center gap-2 rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-800 transition hover:bg-black hover:text-white ">
          ← Back to Products
        </Link>
    </div>

        <div className="grid md:grid-cols-2 gap-12 mt-8">

          {/* Product Image */}
          <div className="bg-gray-100 rounded-2xl overflow-hidden">
            <img
              src={image}
              alt={product.name}
              className="w-full aspect-[4/5] object-cover"
            />
          </div>

          {/* Product Information */}
          <div className="flex flex-col justify-center">

            <p className="text-xs tracking-[3px] uppercase text-gray-400">
              {product.category || "STREETFORM COLLECTION"}
            </p>

            <h1 className="text-4xl font-semibold mt-4">
              {product.name}
            </h1>

            <p className="text-2xl font-medium mt-5">
              {product.price > 0
                ? `${product.currency || "PKR"} ${product.price.toLocaleString()}`
                : "Price coming soon"}
            </p>

            <div className="border-t my-7" />

            <p className="text-gray-600 leading-7">
              {product.description || "A modern essential from STREETFORM."}
            </p>

            {/* Sizes */}
            {product.sizes?.length > 0 && (
              <div className="mt-8">
                <h3 className="font-semibold mb-3">Available Sizes</h3>
                <div className="flex gap-3 flex-wrap">
                  {product.sizes.map((size) => (
                    <span
                      key={size}
                      className="border px-5 py-3 rounded-lg text-sm"
                    >
                      {size}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Colors */}
            {product.colors?.length > 0 && (
              <div className="mt-7">
                <h3 className="font-semibold mb-3">Available Colors</h3>
                <div className="flex gap-3 flex-wrap">
                  {product.colors.map((color) => (
                    <span
                      key={color}
                      className="border px-4 py-2 rounded-full text-sm"
                    >
                      {color}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-8">
              <p className="text-sm text-gray-500">
                {product.stock > 0
                  ? `${product.stock} items available`
                  : "Currently out of stock"}
              </p>
            </div>

            <button
              disabled={!product.stock || !product.price}
              className="mt-5 bg-black text-white py-4 rounded-xl hover:bg-gray-800 disabled:bg-gray-400"
            >
              {product.stock > 0 && product.price > 0
                ? "ADD TO CART"
                : "UNAVAILABLE"}
            </button>

          </div>
        </div>
      </div>
    </main>
  );
}

