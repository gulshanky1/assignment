import ProductList from "@/components/productList";
import { products } from "@/lib/data/product-data";
// import ProductListClient from "@/components/productList";
// import { Product } from "@/types/product-types";

// async function getProducts(): Promise<Product[]> {
//   const res = await fetch("https://fakestoreapi.com/products", {
//     next: { revalidate: 60 },
//   });

//   if (!res.ok) throw new Error("Failed to fetch products");

//   return res.json();
// }

export default async function ProductListPage() {
  // const products = await getProducts();
    const product = products;

  return (
    <div>
      <ProductList initialProducts={product} />
    </div>
  );
}
