import { getStoreByUserId } from "../stores/store.service.js";
import { Product } from "./product.model.js";

import { assertProductOwner, assertStoreOwner } from "../../shared/ownership.js";
// import { uploadProductImage as uploadToCloudinary } from "../../shared/Cloudinary.js";
import {
    uploadProductImage,
    deleteProductImage
} from "../../shared/Cloudinary.js";
import { text } from "body-parser";
import { Store } from "../stores/store.model.js";
import mongoose from "mongoose";

export const createProduct = async (userId, body) => {
    const store = await getStoreByUserId(userId);

    if (!store) {
        const error = new Error("Store does not exist for this user");
        error.status = 404;
        throw error;
    }

    const { name, category, price, weightOrQuantity, stockQty, unit, isPerishable, description, imageUrl } = body;

    const product = await Product.create({
        name,
        category,
        price,
        weightOrQuantity,
        stockQty,
        unit,
        isPerishable,
        description,
        imageUrl,
        isPublished: false,
        storeId: store._id
    });

    return {
        statusCode: 201,
        message: "Product created successfully",
        product
    };
};

export const listVendorProducts = async (userId) => {
    // 1. Find vendor's store
    const store = await getStoreByUserId(userId);

    // 2. If store does not exist
    if (!store) {
        const error = new Error("Store does not exist for this user");
        error.status = 404;
        throw error;
    }

    console.log("Store found:", store);

    // 3. Find products belonging to this store
    const products = await Product.find({
        storeId: store._id
    }).sort({ createdAt: -1 });

    console.log("Products:", products);
    // 4. Return products
    return {
        products
    };
};

// export const updateProduct = async (id, userId, body) => {
//     const product = await Product.findByIdAndUpdate(
//         id,
//         { $set: body },
//         { new: true, runValidators: true }
//     );

//     if (!product) {
//         const error = new Error("Product does not exist");
//         error.status = 404;
//         throw error;
//     }

//     return product;
// };
export const updateProduct = async (productId, userId, data) => {
    // const product = await Product.findById(productId);
     const product = await Product.findByIdAndUpdate(
        productId,
        { $set: data },
        { new: true, runValidators: true }
    );


    if (!product) {
        const error = new Error("Product not found");
        error.status = 404;
        throw error;
    }

    if (data.isPublished !== undefined) {
        product.isPublished = data.isPublished;
    }

    await product.save();

    return product;
};


export const deleteProduct = async (id, userId) => {
    const product = await Product.findByIdAndDelete(id);

    if (!product) {
        const error = new Error("Product does not exist");
        error.status = 404;
        throw error;
    }

    return product;
};


export const updateProductImage = async (req, res, next) => {
    try {
        // 1. Load product
        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        // 2. Check vendor ownership
        await assertProductOwner(req.params.id, req.user.id);

        // 3. Check uploaded file
        if (!req.file) {
            return res.status(400).json({
                message: "Please upload an image"
            });
        }

        // 4. Upload image to Cloudinary
        const image = await uploadToCloudinary(req.file.buffer, {
            productId: product._id.toString(),
            mimetype: req.file.mimetype
        });

        // 5. Update product
        product.imageUrl = image.url;
        product.imagePublicId = image.publicId;

        await product.save();

        // 6. Return updated product
        return res.status(200).json({
            message: "Product image updated successfully",
            product
        });

    } catch (error) {
        next(error);
    }
};


// import Product from "./product.model.js";
// import { assertProductOwner } from "../../shared/ownership.js";


export const replaceProductImage = async (productId, userId, file) => {

    // 1. Find product
    const product = await Product.findById(productId);

    if (!product) {
        throw new Error("Product not found");
    }

    //   // 2. Verify ownership
    //   await assertProductOwner(productId, userId);

    // 3. Capture previous image ID
    const previousPublicId = product.imagePublicId;

    // 4. Upload new image
    const image = await uploadProductImage(file.buffer, {
        productId: product._id.toString(),
        mimetype: file.mimetype
    });

    // 5. Update product
    product.imageUrl = image.url;
    product.imagePublicId = image.publicId;

    await product.save();

    // 6. Delete previous image
    if (previousPublicId) {
        await deleteProductImage(previousPublicId);
    }

    // 7. Return updated product
    return product;
};


export const getProductById = async (productId, userId) => {
    const product = await Product.findById(productId);

    if (!product) {
        const error = new Error("Product does not exist");
        error.status = 404;
        throw error;
    }

    // Check ownership directly
    await assertStoreOwner(product.storeId, userId);

    return product;
};

// export const PublicFilter = (query) => {
//     const filter = () => {
//         isPublished: true,
//             stockQty > 0
//     }

//     if (query.category) {
//         const category = query.category.trim();

//         if (category !== "") {
//             filter.category = category;
//         }
//     }

//     if (query.storeId) {
//         if (!mongoose.Types.ObjectId.isValid(query.storeId)) {
//             const error = new Error("Invalid storeId");
//             error.statusCode = 400;
//             throw error;
//         }

//         filter.storeId = new mongoose.Types.ObjectId.isValid(query.storeId);
//     }
//     return filter;
// };
export const PublicFilter = (query) => {
    const filter = {
        isPublished: true,
        stockQty: { $gt: 0 }
    };

    if (query.category) {
        const category = query.category.trim();

        if (category !== '') {
            filter.category = category;
        }
    }

    if (query.storeId) {
        if (!mongoose.Types.ObjectId.isValid(query.storeId)) {
            const error = new Error("Invalid storeId");
            error.statusCode = 400;
            throw error;
        }

        filter.storeId = new mongoose.Types.ObjectId(query.storeId);
    }

    return filter;
};

export const listPublicProducts = async (query) => {
    const page = parsePage(query.page);
    const limit = parseLimit(query.limit);
    const skip = (page - 1) * limit;
    const filter = PublicFilter(query);

    const total = await Product.countDocuments(filter);
    const products = await Product.find(filter)
        // populate added in 14.12
        .sort({ createdAt: -1 })  // or your documented default
        .skip(skip)
        .limit(limit)
        .populate({
            path: 'storeId',
            select: 'name slug',
            model: 'Store'
        })

        const items = products.map(toPublicProduct);

    return {
        items,
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit) || 0
    };
};

export const parseLimit = (limit) => {
    if (limit === undefined) {
        return 20;
    }

    const parsedLimit = Number(limit);

    if (!Number.isInteger(parsedLimit) || parsedLimit < 1) {
        const error = new Error("Invalid limit");
        error.statusCode = 400;
        throw error;
    }

    return Math.min(parsedLimit, 100);
};

export const parsePage = (page) => {
    if (page === undefined) {
        return 1;
    }

    const parsedPage = Number(page);

    if (!Number.isInteger(parsedPage) || parsedPage < 1) {
        const error = new Error("Invalid page");
        error.statusCode = 400;
        throw error;
    }

    return parsedPage;
};


// export const toPublicProduct = (product) => {
//     const { storeId, ...productData } = product.toObject();

//     return {
//         ...productData,
//         store: storeId
//             ? {
//                 id: storeId._id,
//                 name: storeId.name
//             }
//             : null
//     };
// };
export const toPublicProduct = (product) => {
    const { _id, storeId, ...productData } = product.toObject();

    return {
        ...productData,
        id: _id.toString(),
        store: storeId
            ? {
                id: storeId._id.toString(),
                name: storeId.name
            }
            : null
    };
};


export const getPublicProductById = async (id) => {
    // 1. Validate product ID
    if (!mongoose.Types.ObjectId.isValid(id)) {
        const error = new Error("Invalid product ID");
        error.statusCode = 400;
        throw error;
    }

    // 2. Build the public visibility filter
    const filter = PublicFilter({});

    // 3. Add product ID to the filter
    filter._id = new mongoose.Types.ObjectId(id);

    // 4. Find product and populate store information
    const product = await Product.findOne(filter).populate({
        path: "storeId",
        select: "name slug",
        model: "Store"
    });

    // 5. Return 404 if product doesn't exist or isn't public
    if (!product) {
        const error = new Error("Product not found");
        error.statusCode = 404;
        throw error;
    }

    // 6. Convert product into the public response format
    return toPublicProduct(product);
};