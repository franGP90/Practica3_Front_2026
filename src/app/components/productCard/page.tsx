import { ProductType } from "@/types"
type Params = {
    product: ProductType;
}

const ProductCard = ({ product }: Params) => {

    return (
        <div className="page">
            <h1>{product.title}</h1>
            <p>{product.description}</p>
        </div>
    )
}

export default ProductCard;