import React from 'react';
import { Link } from 'react-router-dom';

const formatPrice = (price, unit) => {
    return `$${price} / ${unit}`;
};

const ProductCard = ({ product }) => {
    const { id, name, price, unit, imageUrl, store } = product;

    return (
        <Link
            to={`/shop/${id}`}
            className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition hover:shadow-md"
        >
            {/* Product Image */}
            <div className="h-48 w-full bg-gray-100">
                {imageUrl ? (
                    <img
                        src={imageUrl}
                        alt={name}
                        className="h-full w-full object-cover"
                    />
                ) : (
                    <div className="flex h-full items-center justify-center text-sm text-gray-400">
                        No photo
                    </div>
                )}
            </div>

            {/* Product Information */}
            <div className="p-4">
                <h3 className="truncate text-sm font-semibold text-gray-900">
                    {name}
                </h3>

                {/* Price */}
                <p className="mt-2 text-sm font-medium text-gray-800">
                    {formatPrice(price, unit)}
                </p>

                {/* Store */}
                <p className="mt-2 truncate text-xs text-gray-500">
                    Sold by {store?.name || "Unknown Store"}
                </p>
            </div>
        </Link>
    );
};

export default ProductCard;