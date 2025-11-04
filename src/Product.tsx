import { useParams } from "react-router"

export function Product(){
    const params = useParams();
    const id = params.productId!;

    return <p>Az {id} adatai</p>
}