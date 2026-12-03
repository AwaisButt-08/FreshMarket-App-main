import mongoose from "mongoose";


const VALID_UNITS = ["kg", "litre", "each", "bunch"];

export const validateCreateProduct = (req,res,next) => {
    const body = req.body;
    const errors = [];

    if (!body || typeof body !== "object" || Array.isArray(body)) {
        const error = new Error("Request body must be a valid object");
        error.status = 400;
        throw error;
    }

    // Name validation
    if (typeof body.name !== "string" || body.name.trim() === "") {
        errors.push("Product name is required");
    }

    // Price validation
    if (body.price === undefined || body.price === null ||
        typeof body.price !== "number" ||
        !Number.isFinite(body.price) || body.price <= 0) {
        errors.push("Price must be a number greater than 0");
    }

    // Unit validation
    if (!VALID_UNITS.includes(body.unit)) {
        errors.push("Invalid product unit");
    }

    // Stock quantity validation
    if (body.stockQty === undefined || body.stockQty === null ||
        typeof body.stockQty !== "number" ||
        !Number.isFinite(body.stockQty) || body.stockQty < 0) {
        errors.push("Stock quantity must be a number greater than or equal to 0");
    }

    // Perishable validation
    if (body.isPerishable !== undefined &&
        typeof body.isPerishable !== "boolean") {
        errors.push("isPerishable must be a boolean");
    }

    // Description validation
    if (body.description !== undefined &&
        typeof body.description !== "string") {
        errors.push("Description must be a string");
    }

    if (errors.length > 0) {
        const error = new Error("Product validation failed");
        error.status = 400;
        error.details = errors;
        throw error;
    }

    next();
};

export const validateUpdateProduct = (req, res, next) => {

    const body = req.body;
    const errors = [];

    const allowedFields = [
        "name",
        "description",
        "category",
        "price",
        "unit",
        "weightOrQuantity",
        "stockQty",
        "isPerishable",
        "isPublished"
    ];

    const VALID_UNITS = ["kg", "litre", "each", "bunch","g","ml","pack","dozen"];

    // Check body
    if (!body || typeof body !== "object" || Array.isArray(body)) {
        const error = new Error("Request body must be a valid object");
        error.status = 400;
        return next(error);
    }

    // Check if at least one field is provided
    if (Object.keys(body).length === 0) {
        errors.push("At least one field is required");
    }

    // Reject fields that cannot be updated
    const invalidFields = Object.keys(body).filter(
        field => !allowedFields.includes(field)
    );

    if (invalidFields.length > 0) {
        errors.push(`Invalid or immutable fields: ${invalidFields.join(", ")}`);
    }

    // Name validation
    if (body.name !== undefined) {
        if (typeof body.name !== "string" || body.name.trim() === "") {
            errors.push("Product name must not be empty");
        }
    }

    // Description validation
    if (body.description !== undefined) {
        if (typeof body.description !== "string") {
            errors.push("Description must be a string");
        }
    }

    // Price validation
    if (body.price !== undefined) {
        if (
            typeof body.price !== "number" ||
            !Number.isFinite(body.price) ||
            body.price <= 0
        ) {
            errors.push("Price must be a number greater than 0");
        }
    }

    // Unit validation
    if (body.unit !== undefined) {
        if (!VALID_UNITS.includes(body.unit)) {
            errors.push("Invalid product unit");
        }
    }

    // Weight or quantity validation
    if (body.weightOrQuantity !== undefined) {
    if (
        (typeof body.weightOrQuantity !== "string" &&
         typeof body.weightOrQuantity !== "number") ||
        body.weightOrQuantity === "" ||
        (typeof body.weightOrQuantity === "string" &&
         body.weightOrQuantity.trim() === "") ||
        (typeof body.weightOrQuantity === "number" &&
         !Number.isFinite(body.weightOrQuantity))
    ) {
        errors.push("Weight or quantity must be a valid string or number");
    }
}

    // Stock quantity validation
    if (body.stockQty !== undefined) {
        if (
            typeof body.stockQty !== "number" ||
            !Number.isFinite(body.stockQty) ||
            body.stockQty < 0
        ) {
            errors.push("Stock quantity must be greater than or equal to 0");
        }
    }

    // Perishable validation
    if (body.isPerishable !== undefined) {
        if (typeof body.isPerishable !== "boolean") {
            errors.push("isPerishable must be a boolean");
        }
    }

    // Published validation
    if (body.isPublished !== undefined) {
        if (typeof body.isPublished !== "boolean") {
            errors.push("isPublished must be a boolean");
        }
    }

    // Return validation errors
    if (errors.length > 0) {
        const error = new Error("Product validation failed");
        error.status = 400;
        error.details = errors;
        return next(error);
    }

    next();
};

export const validateObjectId = (req, res, next) => {
    const { id } = req.params;

    console.log("ID middleware received:", id);
    console.log("Is valid:", mongoose.Types.ObjectId.isValid(id));

    if (!mongoose.Types.ObjectId.isValid(id)) {
        const error = new Error("Invalid ID");
        error.status = 404;
        return next(error);
    }

    next();
};