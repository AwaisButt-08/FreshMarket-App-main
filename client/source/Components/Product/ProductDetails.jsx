
import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getProduct } from '../../Api/product';

const ProductDetail = () => {
    
    const { productId } = useParams();

    const [product, setProduct] = useState(null);
    const [quantity, setQuantity] = useState(1);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [notFound, setNotFound] = useState(false);

    const fetchProduct = async () => {
        try {
            setLoading(true);
            setError('');
            setNotFound(false);

            const data = await getProduct(productId);
            

            setProduct(data);
        } catch (err) {
            if (err.status === 404) {
                setNotFound(true);
            } else {
                setError(err.message || 'Failed to load product');
            }
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProduct();
    }, [productId]);

    const handleAddToCart = () => {
        console.log({
            productId: product.id,
            storeId: product.store?.id,
            quantity,
        });

        alert('Cart wiring in Chapter 17');
    };

    const increaseQuantity = () => {
        if (quantity < product.stockQty) {
            setQuantity(prev => prev + 1);
        }
    };

    const decreaseQuantity = () => {
        if (quantity > 1) {
            setQuantity(prev => prev - 1);
        }
    };

    // Loading state
    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="text-center">
                    <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto"></div>
                    <p className="mt-4 text-gray-600">Loading product...</p>
                </div>
            </div>
        );
    }

    // Product not found
    if (notFound) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
                <div className="text-center">
                    <h1 className="text-3xl font-bold text-gray-800">
                        Product not found
                    </h1>

                    <p className="mt-3 text-gray-500">
                        This product may have been removed or is no longer available.
                    </p>

                    <Link
                        to="/shop"
                        className="inline-block mt-6 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition"
                    >
                        ← Back to shop
                    </Link>
                </div>
            </div>
        );
    }

    // Network / API error
    if (error) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
                <div className="text-center">
                    <h1 className="text-2xl font-bold text-gray-800">
                        Something went wrong
                    </h1>

                    <p className="mt-3 text-gray-500">
                        {error}
                    </p>

                    <button
                        onClick={fetchProduct}
                        className="mt-6 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
                    >
                        Retry
                    </button>

                    <Link
                        to="/shop"
                        className="block mt-4 text-blue-700 hover:underline"
                    >
                        ← Back to shop
                    </Link>
                </div>
            </div>
        );
    }

    // Success state
    if (!product) return null;

    return (
        <div className="min-h-screen bg-blue-50 py-10 px-4 sm:px-6 lg:px-8">

            <div className="max-w-7xl mx-auto">

                {/* Back to shop */}
                <Link
                    to="/shop"
                    className="inline-flex items-center text-blue-700 hover:text-blue-900 font-medium mb-8"
                >
                    ← Back to shop
                </Link>

                {/* Product layout */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 p-6 md:p-10">

                        {/* Product Image */}
                        <div className="bg-gray-50 rounded-xl overflow-hidden flex items-center justify-center min-h-[350px] md:min-h-[450px]">

                            {product.imageUrl ? (
                                <img
                                    src={product.imageUrl}
                                    alt={product.name}
                                    className="w-full h-full max-h-[500px] object-contain p-6"
                                />
                            ) : (
                                <div className="flex flex-col items-center justify-center text-gray-400">
                                    <span className="text-7xl">🛒</span>
                                    <p className="mt-4">No image available</p>
                                </div>
                            )}

                        </div>

                        {/* Product Information */}
                        <div className="flex flex-col">

                            {/* Category */}
                            <span className="inline-flex w-fit bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium capitalize">
                                {product.category}
                            </span>

                            {/* Product Name */}
                            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mt-4">
                                {product.name}
                            </h1>

                            {/* Price */}
                            <div className="mt-5">
                                <p className="text-3xl font-bold text-blue-700">
                                    $ {Number(product.price).toLocaleString()}
                                    <span className="text-lg text-gray-500 font-normal">
                                        {' '}/ {product.unit}
                                    </span>
                                </p>
                            </div>

                            {/* Store */}
                            <div className="mt-5 border-b border-gray-200 pb-5">
                                <p className="text-gray-600">
                                    Sold by{' '}
                                    <span className="font-semibold text-gray-900">
                                        {product.store?.name || 'Unknown store'}
                                    </span>
                                </p>
                            </div>

                            {/* Description */}
                            <div className="mt-6">
                                <h2 className="text-lg font-semibold text-gray-900">
                                    Product Description
                                </h2>

                                <p className="text-gray-600 mt-2 leading-7">
                                    {product.description || 'No description available for this product.'}
                                </p>
                            </div>

                            {/* Stock */}
                            <div className="mt-6">
                                <p className="text-sm font-medium text-gray-700">
                                    Availability:
                                    <span className={`ml-2 ${product.stockQty > 0
                                        ? 'text-blue-600'
                                        : 'text-red-600'
                                        }`}>
                                        {product.stockQty > 0
                                            ? `${product.stockQty} ${product.unit} available`
                                            : 'Out of stock'}
                                    </span>
                                </p>
                            </div>

                            {/* Quantity Picker */}
                            {product.stockQty > 0 && (
                                <div className="mt-6">
                                    <p className="text-sm font-medium text-gray-700 mb-2">
                                        Quantity
                                    </p>

                                    <div className="flex items-center gap-3">

                                        <button
                                            onClick={decreaseQuantity}
                                            disabled={quantity <= 1}
                                            className="w-10 h-10 border border-gray-300 rounded-lg flex items-center justify-center text-lg font-semibold hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed"
                                        >
                                            −
                                        </button>

                                        <span className="w-12 text-center text-lg font-semibold">
                                            {quantity}
                                        </span>

                                        <button
                                            onClick={increaseQuantity}
                                            disabled={quantity >= product.stockQty}
                                            className="w-10 h-10 border border-gray-300 rounded-lg flex items-center justify-center text-lg font-semibold hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed"
                                        >
                                            +
                                        </button>

                                    </div>
                                </div>
                            )}

                            {/* Add to Cart */}
                            <button
                                onClick={handleAddToCart}
                                disabled={product.stockQty <= 0}
                                className="mt-8 w-full bg-blue-600 text-white py-4 px-6 rounded-xl font-semibold text-lg hover:bg-blue-700 transition disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                            >
                                <span>🛒</span>
                                {product.stockQty > 0
                                    ? 'Add to Cart'
                                    : 'Out of Stock'}
                            </button>

                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetail;
