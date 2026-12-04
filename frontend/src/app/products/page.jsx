
// "use client";

// import { useEffect, useState } from "react";
// import Link from "next/link";

// const API_URL = "http://localhost:5000/api/products";

// export default function ProductsPage() {
//   const [products, setProducts] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     async function fetchProducts() {
//       try {
//         setLoading(true);
//         setError("");

//         const response = await fetch(API_URL);

//         if (!response.ok) {
//           throw new Error("Could not fetch products from server.");
//         }

//         const data = await response.json();

//         const productList = Array.isArray(data)
//           ? data
//           : data.products ||
//             data.data?.products ||
//             (Array.isArray(data.data) ? data.data : []);

//         setProducts(productList);
//       } catch (err) {
//         setError(err.message);
//       } finally {
//         setLoading(false);
//       }
//     }

//     fetchProducts();
//   }, []);

//   return (
//     <main className="min-h-screen bg-white text-black">

//       {/* Collection Header */}
//       <section className="max-w-7xl mx-auto px-6 pt-16 pb-10">

//         <p className="text-sm tracking-[4px] text-gray-500 uppercase">
//           STREETFORM COLLECTION
//         </p>

//         <h1 className="text-4xl md:text-5xl font-bold mt-4">
//           All Products
//         </h1>

//         <p className="text-gray-500 mt-4">
//           Discover your everyday style.
//         </p>

//         <div className="border-b border-gray-200 mt-10" />

//       </section>

//       {/* Products */}
//       <section className="max-w-7xl mx-auto px-6 pb-20">

//         {loading && (
//           <div className="text-center py-20">
//             <p className="text-gray-500">
//               Loading products...
//             </p>
//           </div>
//         )}

//         {error && (
//           <div className="text-center py-20">
//             <p className="text-red-600">{error}</p>
//             <button
//               onClick={() => window.location.reload()}
//               className="mt-4 underline"
//             >
//               Try Again
//             </button>
//           </div>
//         )}

//         {!loading && !error && products.length === 0 && (
//           <div className="text-center py-20">
//             <h2 className="text-2xl font-semibold">
//               No Products Found
//             </h2>
//             <p className="text-gray-500 mt-3">
//               Products will appear here when available.
//             </p>
//           </div>
//         )}

//         {!loading && !error && products.length > 0 && (
//           <>
//             <div className="flex justify-between items-center mb-8">
//               <p className="text-sm text-gray-500">
//                 {products.length} Products
//               </p>
//             </div>

//             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">

//               {products.map((product) => {
//                 const image =
//                   product.images?.find(
//                     (img) => img.isPrimary
//                   )?.url ||
//                   product.images?.[0]?.url;

//                 return (
//                   <Link
//                     key={product._id || product.slug}
//                     href={`/products/${product.slug}`}
//                     className="group block"
//                   >

//                     {/* Product Image */}
//                     <div className="relative aspect-[3/4] bg-gray-100 rounded-xl overflow-hidden">

//                       {image ? (
//                         <img
//                           src={image}
//                           alt={product.name || "Product"}
//                           className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
//                         />
//                       ) : (
//                         <div className="w-full h-full flex items-center justify-center text-gray-400">
//                           Image unavailable
//                         </div>
//                       )}

//                       <div className="absolute bottom-4 left-4 right-4">
//                         <div className="bg-white text-black text-center py-3 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
//                           View Product
//                         </div>
//                       </div>

//                     </div>

//                     {/* Product Information */}
//                     <div className="mt-4">

//                       <p className="text-xs uppercase tracking-widest text-gray-500">
//                         {product.category || "STREETFORM"}
//                       </p>

//                       <h2 className="text-lg font-semibold mt-2">
//                         {product.name}
//                       </h2>

//                       <p className="text-gray-600 mt-2">
//                         {Number(product.price) > 0
//                           ? `${product.currency || "PKR"} ${Number(product.price).toLocaleString()}`
//                           : "Price coming soon"}
//                       </p>

//                     </div>

//                   </Link>
//                 );
//               })}

//             </div>
//           </>
//         )}

//       </section>

//     </main>
//   );
// }






"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

// const API_URL = "http://localhost:5000/api/products";
const API_URL = "https://street-wear-production.up.railway.app/api/products";

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchProducts() {
      try {
        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error("Failed to load products");
        }

        const data = await response.json();
        

        const productList = Array.isArray(data)
          ? data
          : data.products ||
            data.data?.products ||
            (Array.isArray(data.data) ? data.data : []);

        setProducts(productList);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500">Loading products...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-red-500">{error}</p>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[#fafafa] px-4 py-12 sm:px-8 lg:px-12">
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-10">
          <p className="text-xs tracking-[4px] text-gray-500 mb-3">
            STREETFORM COLLECTION
          </p>

          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-gray-900">
            Discover Your Style
          </h1>

          <p className="text-gray-500 text-sm mt-3">
            Everyday essentials. Made to stand out.
          </p>
        </div>

        {/* Product Grid */}
        {products.length === 0 ? (
          <p className="text-center text-gray-500">
            No products available.
          </p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-5">

            {products.map((product) => {
              const image =
                product.images?.find((img) => img.isPrimary)?.url ||
                product.images?.[0]?.url ||
                "/placeholder.png";

              return (
                <Link
                  key={product._id || product.slug}
                  href={`/products/${product.slug}`}
                  className="group"
                >
                  <div className="bg-white rounded-xl overflow-hidden border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">

                    {/* Image */}
                    <div className="relative aspect-[4/5] bg-[#f2f2f0] overflow-hidden">
                      <img
                        src={image}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />

                      <span className="absolute top-2 left-2 bg-white/90 text-gray-800 text-[9px] tracking-wider px-2 py-1 rounded-full">
                        NEW
                      </span>
                    </div>

                    {/* Details */}
                    <div className="p-3">
                      <p className="text-[10px] uppercase tracking-wider text-gray-400 mb-1">
                        {product.category || "Streetwear"}
                      </p>

                      <h2 className="text-sm font-medium text-gray-900 truncate">
                        {product.name}
                      </h2>

                      <div className="flex items-center justify-between mt-2 gap-1">
                        <p className="text-sm font-semibold text-gray-900">
                          {product.price > 0
                            ? `${product.currency || "PKR"} ${product.price.toLocaleString()}`
                            : "Price coming soon"}
                        </p>

                        <span className="text-[10px] text-gray-500">
                          {product.stock > 0 ? "In stock" : "Sold out"}
                        </span>
                      </div>

                      <div className="mt-3 text-center bg-gray-900 text-white text-xs py-2 rounded-lg group-hover:bg-gray-700 transition-colors">
                        View Product
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}

          </div>
        )}
      </div>
    </main>
  );
}
