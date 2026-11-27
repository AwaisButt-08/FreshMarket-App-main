
import { Store } from "../modules/stores/store.model.js";
import { Product } from "../modules/products/product.model.js";
import { getStoreByUserId } from "../modules/stores/store.service.js";

export const assertStoreOwner = async (storeId, userId) => {
    const store = await Store.findById(storeId);

    if (!store) {
        const error = new Error("Store does not exist")
        error.status = 404;
        throw error;
    }

    if(store.userId.toString() !== userId.toString()){
        const error = new Error("You do not own this store")
        error.status = 403;
        throw error;
    }

    return store;
};
export const assertProductOwner = async (req,res,next) => {
    // const store = await Product.findById(id);

    // if (!store) {
    //     const error = new Error("Product does not exist")
    //     error.status = 404;
    //     throw error;
    // }

    // if(store.userId.toString() !== userId.toString()){
    //     const error = new Error("You do not own this product")
    //     error.status = 403;
    //     throw error;
    // }

    // return store;

    try{
      const product = await Product.findById(req.params.id);

        if (!product) {
            const error = new Error("Product does not exist");
            error.status = 404;
            throw error;
        }

        const store = await getStoreByUserId(req.user.id);

        if (!store || product.storeId.toString() !== store._id.toString()) {
            const error = new Error("You do not own this product");
            error.status = 403;
            throw error;
        }

        next();
    } catch (error) {
        next(error);
    }
};
