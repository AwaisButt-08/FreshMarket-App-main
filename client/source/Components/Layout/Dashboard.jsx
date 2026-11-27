
// import React from 'react'
// import {
//     FiGrid,
//     FiShoppingBag,
//     FiShoppingCart,
//     FiSettings,
//     FiLogOut,
//     FiEdit2,
//     FiTrash2,
//     FiArrowUpRight,
// } from "react-icons/fi";
// import { NavLink } from 'react-router-dom';
// import { FaStore } from "react-icons/fa";
// import { LuSquarePen } from "react-icons/lu";
// import { useState, useEffect } from 'react';
// import { listVendorProducts } from '../../Api/product';
// import { useAuth } from '../../Hooks/useAuth';

// const Dashboard = () => {
//     const {getAccessToken} = useAuth();
//     const [products, setProducts] = useState([]);
//     const [loading, setLoading] = useState(false);
//     const [error, setError] = useState("");

//     const fetch = async (e) => {
//         e.preventDefault();
//         try {
//             setLoading(true);
//             setError("");
//             const accessToken = getAccessToken();
//             const response = await listVendorProducts(accessToken);
//             if (response) {
//                 setProducts(
//                     Array.isArray(response) ? response : response.products
//                 );
//             }
//         } catch (error) {
//             if (error) {
//                 throw new Error(error.message);
//             }

//         } finally {
//             setLoading(false)
//         }
//     }

//     useEffect(() => {
//         fetch();
//     }, []);

//     const navItems = [
//         { name: "Dashboard", path: "/Vdashboard", icon: <FiGrid /> },
//         { name: "Products", path: "/vendor/products", icon: <FiShoppingBag /> },
//         { name: "Edit Product", path: "/edit-product", icon: <LuSquarePen /> },
//         { name: "Orders", path: "/vendor/orders", icon: <FiShoppingCart /> },
//         { name: "Settings", path: "/storesettings", icon: <FiSettings /> },
//     ];


//     return (
//         <div className='flex min-h-[calc(100vh-64px)] bg-blue-50'>

//             {/* Sidebar */}
//             <aside className="flex w-64 shrink-0 flex-col border-r border-blue-200 bg-blue-100 px-5 py-7">

//                 <div className="mb-10 flex items-center gap-3">
//                     <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-blue-600">
//                         <FaStore size={23} />
//                     </div>

//                     <div>
//                         <h2 className="text-lg font-bold text-blue-600">
//                             Vendor Portal
//                         </h2>
//                         <p className="text-xs text-gray-500">
//                             Manage your store
//                         </p>
//                     </div>
//                 </div>

//                 <nav className="flex flex-col gap-2">
//                     {navItems.map((item) => (
//                         <NavLink
//                             key={item.name}
//                             to={item.path}
//                             end={item.path === "/Vdashboard"}
//                             className={({ isActive }) =>
//                                 `flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition ${isActive
//                                     ? "bg-blue-600 text-white"
//                                     : "text-blue-800 hover:bg-blue-600 hover:text-white"
//                                 }`
//                             }
//                         >
//                             {item.icon}
//                             {item.name}
//                         </NavLink>
//                     ))}
//                 </nav>

//                 <div className="mt-auto border-t border-blue-400 pt-5">
//                     <button className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-blue-800 transition hover:bg-red-50 hover:text-red-600">
//                         <FiLogOut size={18} />
//                         Logout
//                     </button>
//                 </div>
//             </aside>


//             {/* Dashboard Content */}
//             <main className="min-w-0 flex-1 p-6 lg:p-8">

//                 {/* Welcome Section */}
//                 <section className="mb-7 flex flex-wrap items-center justify-between gap-4">
//                     <div>
//                         <h1 className="text-2xl font-bold text-gray-900">
//                             Welcome back, FreshFarm
//                         </h1>
//                         <p className="mt-1 text-sm text-gray-500">
//                             Here's what's happening with your store today.
//                         </p>
//                     </div>

//                     <button className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700">
//                         + New Product
//                     </button>
//                 </section>


//                 {/* Statistics Cards */}
//                 <section className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">

//                     <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
//                         <p className="text-sm font-medium text-gray-500">
//                             Active Listings
//                         </p>
//                         <h2 className="mt-3 text-3xl font-bold text-gray-900">
//                             18
//                         </h2>
//                         <p className="mt-2 text-xs text-green-600">
//                             +2 this week
//                         </p>
//                     </div>

//                     <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
//                         <p className="text-sm font-medium text-gray-500">
//                             Pending Orders
//                         </p>
//                         <h2 className="mt-3 text-3xl font-bold text-gray-900">
//                             4
//                         </h2>
//                         <p className="mt-2 text-xs text-orange-600">
//                             Requires attention
//                         </p>
//                     </div>

//                     <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
//                         <p className="text-sm font-medium text-gray-500">
//                             Revenue (This Week)
//                         </p>
//                         <h2 className="mt-3 text-3xl font-bold text-gray-900">
//                             $842.10
//                         </h2>
//                         <p className="mt-2 text-xs text-green-600">
//                             +12%
//                         </p>
//                     </div>

//                 </section>


//                 {/* Manage Products */}

//                 {/* Products and Recent Orders */}
//                 <section className="grid grid-cols-1 gap-5 xl:grid-cols-3">

//                     {/* Manage Products */}
//                     <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm xl:col-span-2">

//                         <div className="flex items-center justify-between border-b border-gray-200 px-5 py-4">
//                             <h2 className="text-lg font-semibold text-gray-900">
//                                 Manage Products
//                             </h2>

//                             <NavLink
//                                 to="/vendor/products"
//                                 className="flex items-center gap-1 text-sm font-medium text-blue-600 hover:text-blue-800"
//                             >
//                                 View All Catalog
//                                 <FiArrowUpRight />
//                             </NavLink>
//                         </div>

//                         <div className="overflow-x-auto">
//                             <table className="w-full text-left text-sm">

//                                 <thead className="bg-gray-50 text-xs text-gray-500">
//                                     <tr>
//                                         <th className="px-5 py-3 font-medium">Product</th>
//                                         <th className="px-5 py-3 font-medium">Stock Level</th>
//                                         <th className="px-5 py-3 font-medium">Price</th>
//                                         <th className="px-5 py-3 text-center font-medium">Actions</th>
//                                     </tr>
//                                 </thead>

//                                 {/* <tbody className="divide-y divide-gray-200">
//                                     {product.map((product, index) => (
//                                         <tr key={index} className="hover:bg-gray-50">

//                                             <td className="px-5 py-4">
//                                                 <p className="font-medium text-gray-800">
//                                                     {product.name}
//                                                 </p>
//                                                 <p className="mt-1 text-xs text-gray-500">
//                                                     {product.category}
//                                                 </p>
//                                             </td>

//                                             <td className="px-5 py-4">
//                                                 <div className="flex items-center gap-2">
//                                                     <span>{product.stock}</span>
//                                                     <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${product.color}`}>
//                                                         {product.status}
//                                                     </span>
//                                                 </div>
//                                             </td>

//                                             <td className="px-5 py-4 text-gray-700">
//                                                 {product.price}
//                                             </td>

//                                             <td className="px-5 py-4">
//                                                 <div className="flex items-center justify-center gap-4">
//                                                     <button className="text-gray-500 hover:text-blue-600">
//                                                         <FiEdit2 size={16} />
//                                                     </button>
//                                                     <button className="text-gray-500 hover:text-red-600">
//                                                         <FiTrash2 size={16} />
//                                                     </button>
//                                                 </div>
//                                             </td>

//                                         </tr>
//                                     ))}
//                                 </tbody> */}
//                                 <tbody className="divide-y divide-gray-200">
//                                     {loading ? (
//                                         <tr>
//                                             <td colSpan="4" className="px-5 py-4 text-center">
//                                                 Loading products...
//                                             </td>
//                                         </tr>
//                                     ) : error ? (
//                                         <tr>
//                                             <td colSpan="4" className="px-5 py-4 text-center">
//                                                 {error}
//                                                 <button onClick={fetch}>
//                                                     Retry
//                                                 </button>
//                                             </td>
//                                         </tr>
//                                     ) : products.length === 0 ? (
//                                         <tr>
//                                             <td colSpan="4" className="px-5 py-4 text-center">
//                                                 No products yet
//                                             </td>
//                                         </tr>
//                                     ) : (
//                                         products.map((product, index) => (
//                                             <tr key={index} className="hover:bg-gray-50">

//                                                 <td className="px-5 py-4">
//                                                     <p className="font-medium text-gray-800">
//                                                         {product.name}
//                                                     </p>
//                                                     <p className="mt-1 text-xs text-gray-500">
//                                                         {product.category}
//                                                     </p>
//                                                 </td>

//                                                 <td className="px-5 py-4">
//                                                     <div className="flex items-center gap-2">
//                                                         <span>{product.stock}</span>
//                                                         <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${product.color}`}>
//                                                             {product.status}
//                                                         </span>
//                                                     </div>
//                                                 </td>

//                                                 <td className="px-5 py-4 text-gray-700">
//                                                     {product.price}
//                                                 </td>

//                                                 <td className="px-5 py-4">
//                                                     <div className="flex items-center justify-center gap-4">
//                                                         <button className="text-gray-500 hover:text-blue-600">
//                                                             <FiEdit2 size={16} />
//                                                         </button>
//                                                         <button className="text-gray-500 hover:text-red-600">
//                                                             <FiTrash2 size={16} />
//                                                         </button>
//                                                     </div>
//                                                 </td>

//                                             </tr>
//                                         ))
//                                     )}
//                                 </tbody>

//                             </table>
//                         </div>
//                     </div>


//                     {/* Recent Orders */}
//                     <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">

//                         <div className="flex items-center justify-between border-b border-gray-200 px-5 py-4">
//                             <h2 className="text-lg font-semibold text-gray-900">
//                                 Recent Orders
//                             </h2>

//                             <span className="text-gray-400">•••</span>
//                         </div>

//                         <div className="divide-y divide-gray-200">

//                             {/* Order 1 */}
//                             <div className="flex items-center justify-between gap-2 p-4">
//                                 <div className="flex items-center gap-3">
//                                     <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100 text-sm font-semibold text-blue-600">
//                                         SJ
//                                     </div>

//                                     <div>
//                                         <h4 className="text-sm font-semibold text-gray-800">
//                                             Sarah J.
//                                         </h4>
//                                         <p className="text-xs text-gray-500">
//                                             4 items - $32.50
//                                         </p>
//                                     </div>
//                                 </div>

//                                 <div className="text-right">
//                                     <p className="mb-1 text-xs text-gray-400">
//                                         10 mins ago
//                                     </p>
//                                     <span className="rounded-md bg-orange-100 px-2 py-1 text-[10px] font-medium text-orange-700">
//                                         PREPARING
//                                     </span>
//                                 </div>
//                             </div>


//                             {/* Order 2 */}
//                             <div className="flex items-center justify-between gap-2 p-4">
//                                 <div className="flex items-center gap-3">
//                                     <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 text-sm font-semibold text-gray-500">
//                                         MT
//                                     </div>

//                                     <div>
//                                         <h4 className="text-sm font-semibold text-gray-800">
//                                             Mike T.
//                                         </h4>
//                                         <p className="text-xs text-gray-500">
//                                             12 items - $105.00
//                                         </p>
//                                     </div>
//                                 </div>

//                                 <div className="text-right">
//                                     <p className="mb-1 text-xs text-gray-400">
//                                         45 mins ago
//                                     </p>
//                                     <span className="rounded-md bg-green-100 px-2 py-1 text-[10px] font-medium text-green-700">
//                                         READY
//                                     </span>
//                                 </div>
//                             </div>


//                             {/* Order 3 */}
//                             <div className="flex items-center justify-between gap-2 p-4">
//                                 <div className="flex items-center gap-3">
//                                     <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 text-sm font-semibold text-gray-500">
//                                         ER
//                                     </div>

//                                     <div>
//                                         <h4 className="text-sm font-semibold text-gray-800">
//                                             Emily R.
//                                         </h4>
//                                         <p className="text-xs text-gray-500">
//                                             2 items - $14.20
//                                         </p>
//                                     </div>
//                                 </div>

//                                 <div className="text-right">
//                                     <p className="mb-1 text-xs text-gray-400">
//                                         2 hours ago
//                                     </p>
//                                     <span className="rounded-md bg-gray-100 px-2 py-1 text-[10px] font-medium text-gray-600">
//                                         DELIVERED
//                                     </span>
//                                 </div>
//                             </div>

//                         </div>

//                         <div className="p-4">
//                             <NavLink
//                                 to="/vendor/orders"
//                                 className="block w-full rounded-lg border border-gray-300 py-2.5 text-center text-sm font-medium text-gray-700 transition hover:bg-gray-50"
//                             >
//                                 View All Orders
//                             </NavLink>
//                         </div>

//                     </div>

//                 </section>

//             </main>

//         </div>
//     )
// }

// export default Dashboard


import React from 'react'
import {
    FiGrid,
    FiShoppingBag,
    FiShoppingCart,
    FiSettings,
    FiLogOut,
    FiEdit2,
    FiTrash2,
    FiArrowUpRight,
} from "react-icons/fi";
import { NavLink, useNavigate } from 'react-router-dom';
import { FaStore } from "react-icons/fa";
import { LuSquarePen } from "react-icons/lu";
import { useState, useEffect } from 'react';
import { listVendorProducts } from '../../Api/product';
import { useAuth } from '../../Hooks/useAuth';

const Dashboard = () => {
    const { getAccessToken } = useAuth();
    const navigate = useNavigate();

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const fetchProducts = async () => {
        try {
            setLoading(true);
            setError("");

            const accessToken = getAccessToken();

            const response = await listVendorProducts(accessToken);

            setProducts(
                Array.isArray(response)
                    ? response
                    : response?.products || []
            );

        } catch (error) {
            setError(error.message || "Failed to load products");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    const navItems = [
        { name: "Dashboard", path: "/Vdashboard", icon: <FiGrid /> },
        { name: "Products", path: "/vendor/products", icon: <FiShoppingBag /> },
        { name: "Edit Product", path: "/edit-product/:id", icon: <LuSquarePen /> },
        { name: "Orders", path: "/vendor/orders", icon: <FiShoppingCart /> },
        { name: "Settings", path: "/storesettings", icon: <FiSettings /> },
    ];

    return (
        <div className='flex min-h-[calc(100vh-64px)] bg-blue-50'>

            {/* Sidebar */}
            <aside className="flex w-64 shrink-0 flex-col border-r border-blue-200 bg-blue-100 px-5 py-7">

                <div className="mb-10 flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-blue-600">
                        <FaStore size={23} />
                    </div>

                    <div>
                        <h2 className="text-lg font-bold text-blue-600">
                            Vendor Portal
                        </h2>
                        <p className="text-xs text-gray-500">
                            Manage your store
                        </p>
                    </div>
                </div>

                <nav className="flex flex-col gap-2">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.name}
                            to={item.path}
                            end={item.path === "/Vdashboard"}
                            className={({ isActive }) =>
                                `flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition ${isActive
                                    ? "bg-blue-600 text-white"
                                    : "text-blue-800 hover:bg-blue-600 hover:text-white"
                                }`
                            }
                        >
                            {item.icon}
                            {item.name}
                        </NavLink>
                    ))}
                </nav>

                <div className="mt-auto border-t border-blue-400 pt-5">
                    <button className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-blue-800 transition hover:bg-red-50 hover:text-red-600">
                        <FiLogOut size={18} />
                        Logout
                    </button>
                </div>
            </aside>

            {/* Dashboard Content */}
            <main className="min-w-0 flex-1 p-6 lg:p-8">

                {/* Welcome Section */}
                <section className="mb-7 flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">
                            Welcome back, FreshFarm
                        </h1>
                        <p className="mt-1 text-sm text-gray-500">
                            Here's what's happening with your store today.
                        </p>
                    </div>

                    <button
                        onClick={() => navigate("/vendor/products")}
                        className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
                    >
                        + New Product
                    </button>
                </section>

                {/* Statistics Cards */}
                <section className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">

                    <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
                        <p className="text-sm font-medium text-gray-500">
                            Active Listings
                        </p>
                        <h2 className="mt-3 text-3xl font-bold text-gray-900">
                            18
                        </h2>
                        <p className="mt-2 text-xs text-green-600">
                            +2 this week
                        </p>
                    </div>

                    <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
                        <p className="text-sm font-medium text-gray-500">
                            Pending Orders
                        </p>
                        <h2 className="mt-3 text-3xl font-bold text-gray-900">
                            4
                        </h2>
                        <p className="mt-2 text-xs text-orange-600">
                            Requires attention
                        </p>
                    </div>

                    <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
                        <p className="text-sm font-medium text-gray-500">
                            Revenue (This Week)
                        </p>
                        <h2 className="mt-3 text-3xl font-bold text-gray-900">
                            $842.10
                        </h2>
                        <p className="mt-2 text-xs text-green-600">
                            +12%
                        </p>
                    </div>

                </section>

                {/* Products and Recent Orders */}
                <section className="grid grid-cols-1 gap-5 xl:grid-cols-3">
                    {/* 
                    Manage Products
                    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm xl:col-span-2">

                        <div className="flex items-center justify-between border-b border-gray-200 px-5 py-4">
                            <h2 className="text-lg font-semibold text-gray-900">
                                Manage Products
                            </h2>

                            <NavLink
                                to="/vendor/products"
                                className="flex items-center gap-1 text-sm font-medium text-blue-600 hover:text-blue-800"
                            >
                                View All Catalog
                                <FiArrowUpRight />
                            </NavLink>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm">

                                <thead className="bg-gray-50 text-xs text-gray-500">
                                    <tr>
                                        <th className="px-5 py-3 font-medium">Product</th>
                                        <th className="px-5 py-3 font-medium">Stock Level</th>
                                        <th className="px-5 py-3 font-medium">Price</th>
                                        <th className="px-5 py-3 text-center font-medium">Actions</th>
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-gray-200">

                                    {loading ? (
                                        <tr>
                                            <td colSpan="4" className="px-5 py-4 text-center">
                                                Loading products...
                                            </td>
                                        </tr>
                                    ) : error ? (
                                        <tr>
                                            <td colSpan="4" className="px-5 py-4 text-center text-red-600">
                                                <p>{error}</p>
                                                <button
                                                    onClick={fetchProducts}
                                                    className="mt-2 rounded-lg bg-blue-600 px-3 py-1.5 text-white"
                                                >
                                                    Retry
                                                </button>
                                            </td>
                                        </tr>
                                    ) : products.length === 0 ? (
                                        <tr>
                                            <td colSpan="4" className="px-5 py-4 text-center">
                                                No products yet
                                            </td>
                                        </tr>
                                    ) : (
                                        products.map((product) => (
                                            <tr
                                                key={product._id}
                                                className="hover:bg-gray-50"
                                            >

                                                <td className="px-5 py-4">
                                                    <p className="font-medium text-gray-800">
                                                        {product.name}
                                                    </p>
                                                    <p className="mt-1 text-xs text-gray-500">
                                                        {product.category}
                                                    </p>
                                                </td>

                                                <td className="px-5 py-4">
                                                    <span className="text-gray-700">
                                                        {product.stockQty}
                                                    </span>
                                                    <span className={`ml-2 rounded-full px-2.5 py-1 text-xs font-medium ${
                                                        product.stockQty === 0
                                                            ? "bg-red-100 text-red-700"
                                                            : product.stockQty <= 5
                                                                ? "bg-orange-100 text-orange-700"
                                                                : "bg-green-100 text-green-700"
                                                    }`}>
                                                        {product.stockQty === 0
                                                            ? "Out of Stock"
                                                            : product.stockQty <= 5
                                                                ? "Low Stock"
                                                                : "In Stock"}
                                                    </span>
                                                </td>

                                                <td className="px-5 py-4 text-gray-700">
                                                    ${product.price}
                                                </td>

                                                <td className="px-5 py-4">
                                                    <div className="flex items-center justify-center gap-4">
                                                        <button
                                                            onClick={() => navigate(`/edit-product/${product._id}`)}
                                                            className="text-gray-500 hover:text-blue-600"
                                                        >
                                                            <FiEdit2 size={16} />
                                                        </button>

                                                        <button
                                                            className="text-gray-500 hover:text-red-600"
                                                        >
                                                            <FiTrash2 size={16} />
                                                        </button>
                                                    </div>
                                                </td>

                                            </tr>
                                        ))
                                    )}

                                </tbody>
                            </table>
                        </div>
                    </div> */}

                    {/* Manage Products */}
                    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm xl:col-span-2">

                        <div className="flex items-center justify-between border-b border-gray-200 px-5 py-4">
                            <h2 className="text-lg font-semibold text-gray-900">
                                Manage Products
                            </h2>

                            <NavLink
                                to="/vendor/products"
                                className="flex items-center gap-1 text-sm font-medium text-blue-600 hover:text-blue-800"
                            >
                                View All Catalog
                                <FiArrowUpRight />
                            </NavLink>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm">

                                <thead className="bg-gray-50 text-xs text-gray-500">
                                    <tr>
                                        <th className="px-5 py-3 font-medium">Product</th>
                                        <th className="px-5 py-3 font-medium">Stock Level</th>
                                        <th className="px-5 py-3 font-medium">Price</th>
                                        <th className="px-5 py-3 text-center font-medium">Actions</th>
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-gray-200">

                                    {loading ? (
                                        <tr>
                                            <td colSpan="4" className="px-5 py-4 text-center">
                                                Loading products...
                                            </td>
                                        </tr>
                                    ) : error ? (
                                        <tr>
                                            <td colSpan="4" className="px-5 py-4 text-center text-red-600">
                                                <p>{error}</p>
                                                <button
                                                    onClick={fetchProducts}
                                                    className="mt-2 rounded-lg bg-blue-600 px-3 py-1.5 text-white"
                                                >
                                                    Retry
                                                </button>
                                            </td>
                                        </tr>
                                    ) : products.length === 0 ? (
                                        <tr>
                                            <td colSpan="4" className="px-5 py-4 text-center">
                                                No products yet
                                            </td>
                                        </tr>
                                    ) : (
                                        products.map((product) => (
                                            <tr
                                                key={product._id}
                                                className="hover:bg-gray-50"
                                            >

                                                <td className="px-5 py-4">
                                                    <div className="flex items-center gap-3">

                                                        <img
                                                            src={product.imageUrl || "/placeholder.png"}
                                                            alt={product.name}
                                                            className="h-12 w-12 rounded-lg border border-gray-200 object-cover"
                                                        />

                                                        <div>
                                                            <p className="font-medium text-gray-800">
                                                                {product.name}
                                                            </p>
                                                            <p className="mt-1 text-xs text-gray-500">
                                                                {product.category}
                                                            </p>
                                                        </div>

                                                    </div>
                                                </td>

                                                <td className="px-5 py-4">
                                                    <span className="text-gray-700">
                                                        {product.stockQty}
                                                    </span>

                                                    <span className={`ml-2 rounded-full px-2.5 py-1 text-xs font-medium ${product.stockQty === 0
                                                            ? "bg-red-100 text-red-700"
                                                            : product.stockQty <= 5
                                                                ? "bg-orange-100 text-orange-700"
                                                                : "bg-green-100 text-green-700"
                                                        }`}>
                                                        {product.stockQty === 0
                                                            ? "Out of Stock"
                                                            : product.stockQty <= 5
                                                                ? "Low Stock"
                                                                : "In Stock"}
                                                    </span>
                                                </td>

                                                <td className="px-5 py-4 text-gray-700">
                                                    ${product.price}
                                                </td>

                                                <td className="px-5 py-4">
                                                    <div className="flex items-center justify-center gap-4">
                                                        <button
                                                            onClick={() => navigate(`/edit-product/${product._id}`)}
                                                            className="text-gray-500 hover:text-blue-600"
                                                        >
                                                            <FiEdit2 size={16} />
                                                        </button>

                                                        <button
                                                            className="text-gray-500 hover:text-red-600"
                                                        >
                                                            <FiTrash2 size={16} />
                                                        </button>
                                                    </div>
                                                </td>

                                            </tr>
                                        ))
                                    )}

                                </tbody>
                            </table>
                        </div>
                    </div>


                    {/* Recent Orders */}
                    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">

                        <div className="flex items-center justify-between border-b border-gray-200 px-5 py-4">
                            <h2 className="text-lg font-semibold text-gray-900">
                                Recent Orders
                            </h2>

                            <span className="text-gray-400">•••</span>
                        </div>

                        <div className="divide-y divide-gray-200">

                            {/* Order 1 */}
                            <div className="flex items-center justify-between gap-2 p-4">
                                <div className="flex items-center gap-3">
                                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100 text-sm font-semibold text-blue-600">
                                        SJ
                                    </div>

                                    <div>
                                        <h4 className="text-sm font-semibold text-gray-800">
                                            Sarah J.
                                        </h4>
                                        <p className="text-xs text-gray-500">
                                            4 items - $32.50
                                        </p>
                                    </div>
                                </div>

                                <div className="text-right">
                                    <p className="mb-1 text-xs text-gray-400">
                                        10 mins ago
                                    </p>
                                    <span className="rounded-md bg-orange-100 px-2 py-1 text-[10px] font-medium text-orange-700">
                                        PREPARING
                                    </span>
                                </div>
                            </div>

                            {/* Order 2 */}
                            <div className="flex items-center justify-between gap-2 p-4">
                                <div className="flex items-center gap-3">
                                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 text-sm font-semibold text-gray-500">
                                        MT
                                    </div>

                                    <div>
                                        <h4 className="text-sm font-semibold text-gray-800">
                                            Mike T.
                                        </h4>
                                        <p className="text-xs text-gray-500">
                                            12 items - $105.00
                                        </p>
                                    </div>
                                </div>

                                <div className="text-right">
                                    <p className="mb-1 text-xs text-gray-400">
                                        45 mins ago
                                    </p>
                                    <span className="rounded-md bg-green-100 px-2 py-1 text-[10px] font-medium text-green-700">
                                        READY
                                    </span>
                                </div>
                            </div>

                            {/* Order 3 */}
                            <div className="flex items-center justify-between gap-2 p-4">
                                <div className="flex items-center gap-3">
                                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 text-sm font-semibold text-gray-500">
                                        ER
                                    </div>

                                    <div>
                                        <h4 className="text-sm font-semibold text-gray-800">
                                            Emily R.
                                        </h4>
                                        <p className="text-xs text-gray-500">
                                            2 items - $14.20
                                        </p>
                                    </div>
                                </div>

                                <div className="text-right">
                                    <p className="mb-1 text-xs text-gray-400">
                                        2 hours ago
                                    </p>
                                    <span className="rounded-md bg-gray-100 px-2 py-1 text-[10px] font-medium text-gray-600">
                                        DELIVERED
                                    </span>
                                </div>
                            </div>

                        </div>

                        <div className="p-4">
                            <NavLink
                                to="/vendor/orders"
                                className="block w-full rounded-lg border border-gray-300 py-2.5 text-center text-sm font-medium text-gray-700 transition hover:bg-gray-50"
                            >
                                View All Orders
                            </NavLink>
                        </div>

                    </div>

                </section>

            </main>

        </div>
    );
};

export default Dashboard;

