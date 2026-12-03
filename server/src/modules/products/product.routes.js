import Router from "express";
import { createProduct, getPublicProductById, listPublicProducts, replaceProductImage } from "./product.service.js";
import { requireAuth, requireRole } from "../auth/auth.middleware.js";
import { validateCreateProduct } from "./product.schema.js";
import { listVendorProducts } from "./product.service.js";
import { assertProductOwner } from "../../shared/ownership.js";
import { validateUpdateProduct } from "./product.schema.js";
import { updateProduct } from "./product.service.js";
import { deleteProduct } from "./product.service.js";
import { validateObjectId } from "../products/product.schema.js";
import { uploadProductImage } from "./upload.middleware.js";
import { getProductById } from "./product.service.js";


const router = Router();

router.post("/products", requireAuth, requireRole("vendor"), validateCreateProduct, async (req, res) => {
    try {
        const product = await createProduct(req.user.id, req.body);
        res.status(201).json(product);
    } catch (error) {
        if (res.status === 404) {
            throw new Error("Store does not exist for this user");
        } else if (res.status === 403) {
            throw new Error("You do not own this store");
        } else if (res.status === 400) {
            throw new Error("Invalid product data");
        } else {
            console.log(error.message)
            throw new Error("An error occurred while creating the product" || Error.message);
        }
    }
});

router.get(
    "/vendor/products",
    requireAuth,
    requireRole("vendor"),
    async (req, res, next) => {
        console.log("GET VENDOR PRODUCTS ROUTE HIT");
        try {
            const products = await listVendorProducts(req.user.id);

            res.status(200).json(products);

            console.log("Product Found:", products)

        } catch (error) {
            console.log("Route error:", error);
            next(error);
        }
    }
);

router.get(
    "/vendor/products/:id",
    requireAuth,
    requireRole("vendor"),
    validateObjectId,
    async (req, res, next) => {
        console.log("GET PRODUCT ROUTE HIT:", req.params.id);
        try {
            const product = await getProductById(
                req.params.id,
                req.user.id
            );

            res.status(200).json({
                product
            });
        } catch (error) {
            next(error);
        }
    }
);

router.patch("/vendor/products/:id", requireAuth, requireRole("vendor"), validateUpdateProduct, assertProductOwner, async (req, res, next) => {
    try {
        const response = await updateProduct(req.params.id, req.user.id, req.body);

        res.status(200).json(response);
    } catch (error) {
        next(error);
    }
});
router.delete("/vendor/products/:id", requireAuth, requireRole("vendor"), validateObjectId, assertProductOwner, async (req, res, next) => {
    try {
        const response = await deleteProduct(req.params.id, req.user.id);

        res.status(200).json(response);
    } catch (error) {
        next(error);
    }
});

console.log("Product routes file loaded");

router.post(
    "/vendor/products/:id/image",
    requireAuth,
    requireRole("vendor"),
    assertProductOwner,
    uploadProductImage, async (req, res, next) => {
        try {
            console.log("IMAGE UPLOAD ROUTE HIT");
            const response = await replaceProductImage(
                req.params.id,
                req.user.id,
                req.file
            );

            

            res.status(200).json(response);
        } catch (error) {
            next(error);
        }

    }
);



router.get('/products',async(req,res,next)=>{
    try {
        const response = await listPublicProducts(req.query);

        return res.status(200).json(response);
    } catch (error) {
        next(error)
    }
});

router.get('/products/:id', async (req, res, next) => {
    try {
        console.log("PRODUCT ID RECEIVED:", req.params.id);
        const response = await getPublicProductById(req.params.id);

        return res.status(200).json(response);
    } catch (error) {
        next(error);
    }
});
export default router;