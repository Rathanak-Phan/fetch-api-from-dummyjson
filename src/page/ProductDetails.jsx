import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { fetchProductById } from '../api/productsApi';

function ProductDetails() {
    const {id} = useParams();

    const [product, setProduct] = useState(null);

    useEffect(() => {
        async function getProductById() {
            try {
                const data = await fetchProductById(id);

                setProduct(data);
            } catch (err) {
                console.error('Error get product by id: ', err);
                
            }
        }

        getProductById();
    }, [id]);
    

    if (!product) {
        return (
            <div>
                Can not get by ID
            </div>
        )
    }

    return (
        <div>ProductDetails
            <img src={product.thumbnail} alt="" />
            <p>{product.title}</p>
        </div>
    )
}

export default ProductDetails