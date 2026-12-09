import axios from "axios";


async function fetchProduct(limit = 10, skip = 0) {
    const response = await axios.get('/products', {
        params: {
            limit,
            skip
        }
    });

    return response.data;
}

export default fetchProduct;