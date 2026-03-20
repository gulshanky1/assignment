import Buttons from "@/components/common/button";
import Navbar from "@/components/common/navBar";
import { products } from "@/lib/data/product-data";
import { Product } from "@/types/product-types";
import Image from "next/image";


// async function getProduct(id: string): Promise<Product> {
//   const res = await fetch(`https://fakestoreapi.com/products/${id}`, {
//     next: { revalidate: 3600 } 
//   });

//   if (!res.ok) throw new Error('Failed to fetch');
//   return res.json();
// }
export async function getProduct(id: string): Promise<Product> {
  const product = products.find((p) => p.id === Number(id));

  if (!product) {
    throw new Error("Product not found");
  }

  return product;
}


export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {

  const { id } = await params;

  let product;
  try {
    product = await getProduct(id);
  } catch (error) {
    return (
      <div className="min-h-screen flex items-center justify-center p-8">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-red-600 mb-4">Product not found</h2>
          <a href="/products" className="bg-blue-600 text-white px-6 py-2 rounded-lg">
            Browse Products
          </a>
        </div>
      </div>
    );
  }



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
    <>
      <Navbar />
      <div className="mt-25">
      <div className="max-w-7xl  flex flex-col sm:flex-row items-center justify-between gap-6 p-4">


        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">


          <div className="w-full flex justify-center">
            <Image
              src={product.image}
              alt={product.title}
              width={500}
              height={500}
              className="w-full max-w-sm sm:max-w-full h-64 sm:h-130 object-contain border rounded"
            />
          </div>


          <div className="col-span-1 sm:col-span-2 space-y-4">

            <h1 className="text-xs sm:text-sm bg-gray-200 w-fit border rounded px-2 py-1">
              {product.category}
            </h1>

            <h2 className="text-base sm:text-lg font-medium leading-tight">
              {product.title}
            </h2>

            <p className="text-lg font-semibold">
              ₹{product.price.toFixed(2)}
            </p>


            <div className="flex items-center gap-2">
              <div className="flex">{renderStars(product.rating.rate)}</div>
              <span className="text-xs text-gray-500">
                {product.rating.rate} ({product.rating.count})
              </span>
            </div>

            <hr />


            <div>
              <label className="text-sm font-semibold">Description</label>
              <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
                {product.description}
              </p>
            </div>

            <hr />





            <Buttons product={product} />

          </div>
        </div>
      </div>
      </div>
    </>

  );
}
