import { Router } from "express";
import { requireAuth, requireRole } from "../auth/auth.middleware.js";
import { assertStoreOwner } from "../../shared/ownership.js";
import { updateStore, createStore, getStoreByUserId } from "./store.service.js";
import { validateUpdateStore, validateCreateStore } from "./store.schema.js";
import mongoose from "mongoose";

const router = Router();

router.post("/", requireAuth, requireRole("vendor"), async (req, res, next) => {
    try {
      
    const errors = validateCreateStore(req.body);

    if (errors.length > 0) {
        const error = new Error("Invalid store data");
        error.status = 400;
        error.errors = errors;
        throw error;
    }

    const userId = req.user.id;

    const newStore = await createStore(userId, req.body);

    res.status(201).json(newStore);
    } catch (error) {
        next(error);
    }
});


router.patch("/:id", requireAuth, requireRole("vendor"), async (req, res, next) => {
    try {
        const storeId = req.params.id;
        const userId = req.user.id;
        // 1. Validate store ID
        if (!mongoose.Types.ObjectId.isValid(storeId)) {
            const error = new Error("Invalid store ID");
            error.status = 404;
            throw error;
        }

        // 2. Validate request body
        const errors = validateUpdateStore(req.body);

        if (errors.length > 0) {
            const error = new Error("Invalid body");
            error.status = 400;
            throw error;
        }

        // 3. Check store ownership
        await assertStoreOwner(storeId, userId);

        // 4. Update store
        const updatedStore = await updateStore(
            storeId,
            userId,
            req.body
        );

        // 5. Return updated store
        res.status(200).json({
            success: true,
            store: updatedStore
        });

    } catch (error) {
        next(error);
    }
});


router.get("/me", requireAuth, requireRole("vendor"), async (req, res, next) => {
    try{
        console.log("req.user", req.user);
        const userId = req.user.id;
    const store = await getStoreByUserId(userId);

    if (!store) {
        const error = new Error("Store not found for this user");
        error.status = 404;
        throw error;
    }
    res.status(200).json(store);
    }catch (error) {
        next(error);
    }
   
});




export default router;