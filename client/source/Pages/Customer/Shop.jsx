import React from 'react'
import { useEffect } from 'react';
import { useState } from 'react'
import { getProducts } from '../../Api/product';
import Categories from '../../constants/Categories.js';
import ProductCard from '../../Components/Product/PRoductCard';
import Vegetables from '../../../public/Vegetables.jpg'
import Vegees from '../../../public/Vegees.jpg'
import freshFruits from '../../../public/fresh-fruits.jpg'
import Navbar from '../../Components/Navbar.jsx'

const Shop = ({
    onCategoryChange,
    onAddToCart }) => {
    const [category, setCategory] = useState('');
    const [storeId, setStoreId] = useState('');
    const [page, setPage] = useState(1);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [totalPages, setTotalPages] = useState(0)
    const [limit, setLimit] = useState(20)
    const [items, setItems] = useState([]);
    const [total, setTotal] = useState(0);

    function handleCategoryChange(value) {
        setCategory(value);
        setPage(1);
    };

    function handleStoreChange(value) {
        setStoreId(value);
        setPage(1);
    }

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                setLoading(true);
                setError('');

                const params = {
                    page,
                    limit,
                    ...(category && { category }),
                    ...(storeId && { storeId }),
                };

                const data = await getProducts(params);

                setItems(data.items);
                setTotalPages(data.totalPages);
                setTotal(data.total);
            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, [page, limit, category, storeId]);
    return (
        <>
        <Navbar/>
        <div className="min-h-screen bg-blue-50 px-4 py-6 sm:px-6 lg:px-8">


            {/* Hero Banner */}
            <div
                className="relative flex min-h-[260px] items-center justify-center overflow-hidden rounded-xl bg-cover bg-center text-center"
            // style={{
            //     backgroundImage: {vegetables}
            // }}
            >
                <div className="absolute inset-0 ">
                    <img src={freshFruits} alt="" className='object-bottom' />
                </div>

                <div className="relative z-10 px-4  text-blue-900">
                    <h1 className="text-3xl font-bold sm:text-4xl">
                        Fresh from local farms to your door
                    </h1>

                    <p className="mx-auto mt-3 max-w-xl text-sm text-grey-800 font-bold sm:text-base">
                        Discover the best seasonal produce and artisanal
                        goods from your community.
                    </p>
                </div>
            </div>

            {/* Categories */}
            {/* <div className="my-6 flex flex-wrap items-center gap-2">
                <button
                    onClick={() => onCategoryChange('')}
                    className={`rounded-full border px-4 py-2 text-sm transition ${category === ''
                            ? 'border-indigo-600 bg-indigo-600 text-white'
                            : 'border-gray-300 bg-white text-gray-600 hover:border-indigo-500'
                        }`}
                >
                    All
                </button>

                {Categories.map((type) => (
                    <button
                        key={type}
                        onClick={() => handleCategoryChange(type)}
                        className={`rounded-full border px-4 py-2 text-sm capitalize transition ${category === type
                                ? 'border-indigo-600 bg-indigo-600 text-white'
                                : 'border-gray-300 bg-white text-gray-600 hover:border-indigo-500'
                            }`}
                    >
                        {type}
                    </button>
                ))}
            </div> */}

            <div className="w-full max-w-xs mt-3">
                {/* <label
                    htmlFor="category"
                    className="mb-2 block text-sm font-medium text-gray-700"
                >
                    Category
                </label> */}

                <select
                    id="category"
                    name="category"
                    value={category}
                    onChange={(e) => handleCategoryChange(e.target.value)}
                    className="w-full rounded-t-lg border border-blue-300  bg-white px-3 py-2.5 text-sm text-blue-700 outline-none focus:border-blue-300 focus:ring-2 focus:ring-blue-100"
                >
                    <option value="">All categories</option>

                    {Categories.map((type) => (
                        <option key={type} value={type}>
                            {type.charAt(0).toUpperCase() + type.slice(1)}
                        </option>
                    ))}
                </select>
            </div>

            {/* Products Grid */}
            {items.length > 0 ? (
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {items.map((product) => (
                        <ProductCard
                            key={product.id}
                            product={product}
                            onAddToCart={onAddToCart}
                        />
                    ))}
                </div>
            ) : (
                <div className="py-16 text-center">
                    <h2 className="text-lg font-semibold text-gray-700">
                        No products found
                    </h2>
                    <p className="mt-2 text-sm text-gray-500">
                        Try selecting another category.
                    </p>
                </div>
            )}

        </div>
        </>
    )
}

export default Shop
