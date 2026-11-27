import { Store } from "./store.model.js";
import mongoose from "mongoose";

export const updateStore = async (storeId, userId, data) => {

    const store = await Store.findById(storeId);
    if(!store){
        const error = new Error("Store not found");
        error.status = 404;
        throw error;
    }
    const allowedFields = ["name", "description", "address","logoUrl", "slug"];

    allowedFields.forEach((field) => {
        if (data[field] !== undefined) {
            store[field] = data[field];
        }
    });

    const unknownFields = Object.keys(data).filter(
        (field) => !allowedFields.includes(field)
    );

    if (unknownFields.length > 0) {
        const error = new Error(`Unknown fields: ${unknownFields.join(", ")}`);
        error.status = 400;
        throw error;
    }

    await store.save();

    return store;
};

export const createStore = async(userId,data)=>{
    // const store = await Store.findById(userId);

    // if(store){
    //     const error = new Error("Store already exists for this user");
    //     error.status = 409;
    //     throw error;
    // }

    // if(!store){
    //     await Store.create({
    //         userId: user._id,
    //         name: data.name,
    //         description: data.description,
    //         address: data.address,
    //     })
    // }

    // await store.save();
    // return store;

      const store = await Store.findOne({ userId });

    if (store) {
        const error = new Error("Store already exists for this user");
        error.status = 409;
        throw error;
    }

    const newStore = await Store.create({
        userId,
        name: data.name,
        slug: data.name.toLowerCase().replace(/\s+/g, "-"),
        description: data.description,
        address: data.address,
    });

    return newStore;
};

export const getStoreByUserId = async(userId) => {
    const store = await Store.findOne({userId});

    if(store){
        return store;
    }else{
        return null;
    }
};

