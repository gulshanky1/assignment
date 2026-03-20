import ProductPage from "@/components/productDetailPage";


export default function page({ params }: { params: Promise<{ id: string }> }){
 return(
        <ProductPage params={params}/>
    )
}