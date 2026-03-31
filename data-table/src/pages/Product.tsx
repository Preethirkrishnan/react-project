import { useParams } from "react-router-dom"

const Product = () => {
    const params = useParams<{productId: string}>();

    return(
        <>
            <div>Product {params.productId}</div>
        </>
    )
}

export default Product