export const createStore = async (formData,accessToken) => {

    const response = await fetch("http://localhost:5000/api/stores/", {
        method: "POST",
        headers: {
            Authorization: `Bearer ${accessToken}`,
            "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
            name: formData.name,
            description: formData.description,
            address: formData.address,
            logoUrl: formData.logoUrl,
            slug: formData.name.toLowerCase().replace(/\s+/g, "-")
        }),
    });

    const result = await response.json();

    if (!response.ok) {
        const error = new Error(result.message || "Failed to create store");
        error.status = response.status;
        error.errors = result.errors;
        throw error;
    }

    return result;
};

export const getMyStore = async (accessToken) => {
    const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/stores/me`,
        {
            method: "GET",
            headers: {
                Authorization: `Bearer ${accessToken}`,
            },
            credentials: "include",
        }
    );

    const result = await response.json();

    if (!response.ok) {
        const error = new Error(result.message || "Failed to fetch store");
        error.status = response.status;
        error.errors = result.errors;
        throw error;
    }

    return result;
};

export const updateStore = async (storeId, data, accessToken) => {
    const response = await fetch(`http://localhost:5000/api/stores/${storeId}`, {
        method: "PATCH",
        headers: {
            Authorization: `Bearer ${accessToken}`,
            "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(data),
    });

    const result = await response.json();

    if (!response.ok) {
        const error = new Error(result.message || "Failed to update store");
        error.status = response.status;
        error.errors = result.errors;
        throw error;
    }

    return result;
};


