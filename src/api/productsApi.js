import api from "./axois";

export async function fetchProducts(limit = 3, skip = 1) {
    const response = await api.get('/products', {
        params: {
            limit,
            skip
        }
    });

    return response.data;
}

