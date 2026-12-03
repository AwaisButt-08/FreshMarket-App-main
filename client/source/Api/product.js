


export const listVendorProducts = async (accessToken) => {
    const response = await fetch(`${import.meta.env.VITE_API_URL}/api/vendor/products`, {
        method: "GET",
        headers: {
            Authorization: `Bearer ${accessToken}`,
            "Content-Type": "application/json",
        },
        credentials: "include",
    })

    const result = await response.json();

    if (!response.ok) {
        const error = new Error(result.message || "Failed to update store");
        error.status = response.status;
        error.errors = result.errors;
        throw error;
    }

    return result;
};

export const createProduct = async (data, accessToken) => {
    const response = await fetch(`${import.meta.env.VITE_API_URL}/api/products/`, {
        method: "POST",
        headers: {
            Authorization: `Bearer ${accessToken}`,
            "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
            name: data.name,
            category: data.category,
            price: data.price,
            weightOrQuantity: data.weightOrQuantity,
            stockQty: data.stockQty,
            unit: data.unit,
            isPerishable: data.isPerishable,
            description: data.description,
            imageUrl: data.imageUrl
        })
    })

    const result = await response.json();

    if (!response.ok) {
        const error = new Error(result.message || "Failed to create product");
        error.status = response.status;
        error.errors = result.errors;
        throw error;
    }

    return result;
};

// export const updateProductImage = async (productId, file) => {
//     const form = new FormData();

//     form.append('image', file);

//     const { data } = await api.post(
//         `/products/${productId}/image`,
//         form
//     );

//     return data;
// };

export const updateProductImage = async (
    productId,
    file,
    accessToken
) => {
    const formData = new FormData();
    formData.append("image", file);

    const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/vendor/products/${productId}/image`,
        {
            method: "POST",
            headers: {
                Authorization: `Bearer ${accessToken}`
            },
            credentials: "include",
            body: formData
        }
    );

    const result = await response.json();
    console.log("Upload status:", response.status);
    console.log("Upload response:", result);

    if (!response.ok) {
        const error = new Error(
            result.message || "Image upload failed"
        );

        error.status = response.status;
        throw error;
    }

    return result;
};

export const getProductById = async (productId, accessToken) => {
    const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/vendor/products/${productId}`,
        {
            method: "GET",
            headers: {
                Authorization: `Bearer ${accessToken}`,
                "Content-Type": "application/json",
            },
            credentials: "include",
        }
    );

    const result = await response.json();

    if (!response.ok) {
        const error = new Error(result.message || "Failed to fetch product");
        error.status = response.status;
        error.errors = result.errors;
        throw error;
    }

    return result;
};

export const updateProduct = async (productId, data, accessToken) => {
    const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/vendor/products/${productId}`,
        {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${accessToken}`
            },
            credentials: "include",
            body: JSON.stringify(data)
        }
    );

    const result = await response.json();

    if (!response.ok) {
        const error = new Error(
            result.message || "Failed to update product"
        );

        error.status = response.status;
        error.errors = result.errors || result.details;

        throw error;
    }

    return result;
};


export const getProducts = async (params) => {
    const query = new URLSearchParams(params).toString();

    const response = await fetch(`${import.meta.env.VITE_API_URL}/api/products?${query}`);
    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.message && "Failed to fetch products");
    }

    return result;
};


export const getProduct = async(id)=>{
   
    
    const response = await fetch(`${import.meta.env.VITE_API_URL}/api/products/${id}`);
    

    const result = await response.json();

    

    if(!response.ok){
        const error = new Error(result.message || "Cannot fetch product");
        error.status = response.status;
        throw error;

    }

    return result;
};