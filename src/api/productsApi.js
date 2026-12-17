import api from "./axios";

export async function fetchProducts(limit = 7, skip = 0) {
    const response = await api.get('/products', {
        params: {
            limit,
            skip
        }
    });

    return response.data;
}

export async function fetchSearchProducts(query, limit = 2, skip = 0) {
    const response = await api.get('/products/search', {
        params: {
            q: query,
            limit,
            skip
        }
    });

    return response.data;
}

export async function fetchCategories() {
    const response = await api.get('/products/category-list');

    return response.data;
}

export async function fetchProductByCategory(category, limit = 3, skip = 0) {
    const response = await api.get(`/products/category/${category}`, {
        params: {
            limit,
            skip
        }
    });

    return response.data;
}

export async function fetchProductById(id) {
    const response = await api.get(`/products/${id}`);

    return response.data;
}