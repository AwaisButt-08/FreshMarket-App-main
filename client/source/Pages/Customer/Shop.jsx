// import React from 'react'
// import { useEffect } from 'react';
// import { useState } from 'react'
// import { getProducts } from '../../Api/product';
// import Categories from '../../constants/Categories.js';
// import ProductCard from '../../Components/Product/PRoductCard';
// import Vegetables from '../../../public/Vegetables.jpg'
// import Vegees from '../../../public/Vegees.jpg'
// import freshFruits from '../../../public/fresh-fruits.jpg'
// import Navbar from '../../Components/Navbar.jsx'
// import { MdRefresh } from "react-icons/md"
// const Shop = ({
//     onCategoryChange,
//     onAddToCart }) => {
//     const [category, setCategory] = useState('');
//     const [storeId, setStoreId] = useState('');
//     const [page, setPage] = useState(1);
//     const [loading, setLoading] = useState(false);
//     const [error, setError] = useState('');
//     const [totalPages, setTotalPages] = useState(0)
//     const [limit, setLimit] = useState(20)
//     const [items, setItems] = useState([]);
//     const [total, setTotal] = useState(0);

//     function handleCategoryChange(value) {
//         setCategory(value);
//         setPage(1);
//     };

//     function handleStoreChange(value) {
//         setStoreId(value);
//         setPage(1);
//     }

//     useEffect(() => {
//         const fetchProducts = async () => {
//             try {
//                 setLoading(true);
//                 setError('');

//                 const params = {
//                     page,
//                     limit,
//                     ...(category && { category }),
//                     ...(storeId && { storeId }),
//                 };

//                 const data = await getProducts(params);

//                 setItems(data.items);
//                 setTotalPages(data.totalPages);
//                 setTotal(data.total);
//             } catch (error) {
//                 setError(error.message);
//             } finally {
//                 setLoading(false);
//             }
//         };

//         fetchProducts();
//     }, [page, limit, category, storeId]);
//     return (
//         <>
//             <Navbar />
//             <div className="min-h-screen bg-blue-50 px-4 py-6 sm:px-6 lg:px-8">


//                 {/* Hero Banner */}
//                 <div
//                     className="relative flex min-h-[260px] items-center justify-center overflow-hidden rounded-xl bg-cover bg-center text-center"
//                 // style={{
//                 //     backgroundImage: {vegetables}
//                 // }}
//                 >
//                     <div className="absolute inset-0 ">
//                         <img src={freshFruits} alt="" className='object-bottom' />
//                     </div>

//                     <div className="relative z-10 px-4  text-blue-900">
//                         <h1 className="text-3xl font-bold sm:text-4xl">
//                             Fresh from local farms to your door
//                         </h1>

//                         <p className="mx-auto mt-3 max-w-xl text-sm text-grey-800 font-bold sm:text-base">
//                             Discover the best seasonal produce and artisanal
//                             goods from your community.
//                         </p>
//                     </div>
//                 </div>

//                 {/* Categories */}
//                 {/* <div className="my-6 flex flex-wrap items-center gap-2">
//                 <button
//                     onClick={() => onCategoryChange('')}
//                     className={`rounded-full border px-4 py-2 text-sm transition ${category === ''
//                             ? 'border-indigo-600 bg-indigo-600 text-white'
//                             : 'border-gray-300 bg-white text-gray-600 hover:border-indigo-500'
//                         }`}
//                 >
//                     All
//                 </button>

//                 {Categories.map((type) => (
//                     <button
//                         key={type}
//                         onClick={() => handleCategoryChange(type)}
//                         className={`rounded-full border px-4 py-2 text-sm capitalize transition ${category === type
//                                 ? 'border-indigo-600 bg-indigo-600 text-white'
//                                 : 'border-gray-300 bg-white text-gray-600 hover:border-indigo-500'
//                             }`}
//                     >
//                         {type}
//                     </button>
//                 ))}
//             </div> */}

//                 <div className="w-full max-w-xs mt-3">
//                     {/* <label
//                     htmlFor="category"
//                     className="mb-2 block text-sm font-medium text-gray-700"
//                 >
//                     Category
//                 </label> */}

//                     <select
//                         id="category"
//                         name="category"
//                         value={category}
//                         onChange={(e) => handleCategoryChange(e.target.value)}
//                         className="w-full rounded-t-lg border border-blue-300  bg-white px-3 py-2.5 text-sm text-blue-700 outline-none focus:border-blue-300 focus:ring-2 focus:ring-blue-100"
//                     >
//                         <option value="">All categories</option>

//                         {Categories.map((type) => (
//                             <option key={type} value={type}>
//                                 {type.charAt(0).toUpperCase() + type.slice(1)}
//                             </option>
//                         ))}
//                     </select>
//                 </div>

//                 {/* Products Grid */}

//                 {loading ? (
//                     <div className="py-16 text-center">
//                         <p className="text-lg font-medium text-blue-600">
//                             Products are loading...
//                         </p>
//                     </div>
//                 ) : items.length > 0 ? (
//                     <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
//                         {items.map((product) => (
//                             <ProductCard
//                                 key={product.id}
//                                 product={product}
//                                 onAddToCart={onAddToCart}
//                             />
//                         ))}
//                     </div>
//                 ) : (
//                     <div className="py-16 text-center">
//                         <h2 className="text-lg font-semibold text-gray-700">
//                             No products found
//                         </h2>
//                         <p className="mt-2 text-sm text-gray-500">
//                             Try selecting another category.
//                         </p>
//                     </div>
//                 )}

//             </div>
//         </>
//     )
// }

// export default Shop


import { useEffect, useState } from 'react';
import { getProducts } from '../../Api/product';
import Categories from '../../constants/Categories.js';
import ProductCard from '../../Components/Product/ProductCard.jsx';
import freshFruits from '../../../public/fresh-fruits.jpg';
import Navbar from '../../Components/Navbar.jsx';
import { MdRefresh } from "react-icons/md";
import {SHOP_STORES} from '../../constants/stores.js'

const Shop = ({ onAddToCart, stores = [] }) => {
    const [category, setCategory] = useState('');
    const [storeId, setStoreId] = useState('');
    const [page, setPage] = useState(1);
    const [limit] = useState(20);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const [items, setItems] = useState([]);
    const [total, setTotal] = useState(0);
    const [totalPages, setTotalPages] = useState(0);

    const [retry, setRetry] = useState(0);

    function handleCategoryChange(value) {
        setCategory(value);
        setPage(1);
    }

    function handleStoreChange(value) {
        setStoreId(value);
        setPage(1);
    }

    function clearFilters() {
        setCategory('');
        setStoreId('');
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
                console.log("PRODUCT API RESPONSE:", data);

                setItems(data.items || []);
                setTotal(data.total || 0);
                setTotalPages(data.totalPages || 0);

            } catch (error) {
                setItems([]);
                setError(error.message || 'Failed to load products');
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, [page, limit, category, storeId, retry]);

    return (
        <>
            <Navbar />

            <div className="min-h-screen bg-blue-50 px-4 py-6 sm:px-6 lg:px-8">

                {/* Hero Banner */}
                <div className="relative flex min-h-[260px] items-center justify-center overflow-hidden rounded-xl bg-cover bg-center text-center">

                    <div className="absolute inset-0">
                        <img
                            src={freshFruits}
                            alt=""
                            className="h-full w-full object-cover"
                        />
                    </div>

                    <div className="relative z-10 px-4 text-white">
                        <h1 className="text-3xl font-bold sm:text-4xl">
                            Fresh from local farms to your door
                        </h1>

                        <p className="mx-auto mt-3 max-w-xl text-sm font-bold text-gray-800 sm:text-base">
                            Discover the best seasonal produce and artisanal
                            goods from your community.
                        </p>
                    </div>
                </div>

                {/* Filters */}
                <div className="my-6 flex flex-wrap gap-4">

                    {/* Category Filter */}
                    <div className="w-full max-w-xs">
                        <label
                            htmlFor="category"
                            className="mb-2 block text-sm font-medium text-gray-700"
                        >
                            Category
                        </label>

                        <select
                            id="category"
                            name="category"
                            value={category}
                            onChange={(e) => handleCategoryChange(e.target.value)}
                            className="w-full rounded-t-lg border border-blue-300 bg-white px-3 py-2.5 text-sm text-blue-700 outline-none focus:ring-2 focus:ring-blue-100"
                        >
                            <option value="">All categories</option>

                            {Categories.map((type) => (
                                <option key={type} value={type}>
                                    {type.charAt(0).toUpperCase() + type.slice(1)}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Store Filter */}
                    <div className="w-full max-w-xs">
                        <label
                            htmlFor="store"
                            className="mb-2 block text-sm font-medium text-gray-700"
                        >
                            Store
                        </label>

                        <select
                            id="store"
                            name="store"
                            value={storeId}
                            onChange={(e) => handleStoreChange(e.target.value)}
                            className="w-full rounded-t-lg border border-blue-300 bg-white px-3 py-2.5 text-sm text-blue-700 outline-none focus:ring-2 focus:ring-blue-100"
                        >
                            <option value="">All stores</option>

                            {SHOP_STORES.map((store) => (
                                <option key={store.id} value={store.id}>
                                    {store.name}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>

                {/* Error State */}
                {error && !loading && (
                    <div className="py-10 text-center">
                        <p className="mb-4 text-red-600">
                            {error}
                        </p>

                        <button
                            onClick={() => setRetry((previous) => previous + 1)}
                            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
                        >
                            <MdRefresh size={20} />
                            Retry
                        </button>
                    </div>
                )}

                {/* Loading State */}
                {loading && (
                    <div className="py-16 text-center">
                        <p className="text-lg font-medium text-blue-600">
                            Products are loading...
                        </p>
                    </div>
                )}

                {/* Empty State */}
                {!loading && !error && items.length === 0 && (
                    <div className="py-16 text-center">
                        <h2 className="text-lg font-semibold text-gray-700">
                            No products match your filters
                        </h2>

                        <p className="mt-2 text-sm text-gray-500">
                            Try selecting another category or store.
                        </p>

                        <button
                            onClick={clearFilters}
                            className="mt-4 rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
                        >
                            Clear filters
                        </button>
                    </div>
                )}

                {/* Products Grid */}
                {!loading && !error && items.length > 0 && (
                    <>
                        <p className="mb-4 text-sm text-gray-600">
                            Showing {items.length} products out of {total}
                        </p>

                        <div className="grid grid-cols-2 gap-5 lg:grid-cols-3 xl:grid-cols-4">
                            {items.map((product) => (
                                <ProductCard
                                    key={product.id}
                                    product={product}
                                    onAddToCart={onAddToCart}
                                />
                            ))}
                        </div>

                        {/* Pagination */}
                        {totalPages > 0 && (
                            <div className="mt-8 flex items-center justify-center gap-4">

                                <button
                                    disabled={page === 1}
                                    onClick={() => setPage((previous) => previous - 1)}
                                    className="rounded-lg border border-blue-300 px-4 py-2 text-blue-700 disabled:cursor-not-allowed disabled:opacity-40"
                                >
                                    Previous
                                </button>

                                <span className="text-sm font-medium text-gray-700">
                                    Page {page} of {totalPages}
                                </span>

                                <button
                                    disabled={page >= totalPages}
                                    onClick={() => setPage((previous) => previous + 1)}
                                    className="rounded-lg border border-blue-300 px-4 py-2 text-blue-700 disabled:cursor-not-allowed disabled:opacity-40"
                                >
                                    Next
                                </button>

                            </div>
                        )}
                    </>
                )}

            </div>
        </>
    );
};

export default Shop;

