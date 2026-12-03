import mongoose from "mongoose";

export const validateCreateStore = (body) => {

    const errors = [];

    const { name, description, address, logoUrl ,slug} = body;

        // 1. Check body before destructuring
    if (body === null || body === undefined || typeof body !== "object" || Array.isArray(body)) {
        errors.push("Request body must be a valid object");
        return errors;
    }

    // 1. Name is required and must not be empty
    if (!name || name.trim().length === 0) {
        errors.push("Store name is required");
    }

    // 2. Maximum name length
    if (name && name.length > 10) {
        errors.push("Store name must not exceed 10 characters");
    }

    // 3. Address validation
    // if (!address || !mongoose.Types.ObjectId.isValid(address)) {
    //     errors.push("Invalid address");
    // }
    if (!address || typeof address !== "string" || address.trim().length === 0) {
    errors.push("Address is required and must be a valid string");
}

    // 4. Logo URL validation
    const urlRegex = /^https?:\/\/.+\..+/;

    if (logoUrl && !urlRegex.test(logoUrl)) {
        errors.push("Invalid logo URL");
    }

    // 5. Reject unknown fields (including userId)
    const allowedFields = ["name", "description", "address", "logoUrl","slug"];

    const unknownFields = Object.keys(body).filter(
        (field) => !allowedFields.includes(field)
    );

    if (unknownFields.length > 0) {
        errors.push(`Unknown fields: ${unknownFields.join(", ")}`);
    }

    return errors;
};

export const validateUpdateStore = (body) => {

    const errors = [];

    const allowedFields = ["name", "description", "address", "logoUrl", "slug"];

    const { name, description, address, logoUrl,slug } = body;

    // 1. Name is required and must not be empty
    if (name !== undefined && name.trim().length === 0 ) {
        const error = new Error("Store name is required");
        error.status = 400;
        throw error;
    }

    // 2. Maximum name length
    if (name !== undefined && name.length > 10) {
        errors.push("Store name must not exceed 10 characters");
    }

    // 3. Address validation
    if (address !== undefined && !mongoose.Types.ObjectId.isValid(address)) {
        errors.push("Invalid address");
    }

    // 4. Logo URL validation
   const urlRegex = /^https?:\/\/.+\..+/;

    if (logoUrl && !urlRegex.test(logoUrl)) {
        errors.push("Invalid logo URL");
    }

    const unknownFields = Object.keys(body).filter(
        (field) => !allowedFields.includes(field)
    );

    if (unknownFields.length > 0) {
        errors.push(`Unknown fields: ${unknownFields.join(", ")}`);
    }

    if(body === null || body === undefined){
        const error = new Error("Request body cannot be null or undefined");
        error.status = 400;
        throw error;
    }
    return errors;
};