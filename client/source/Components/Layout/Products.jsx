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
// import { useState } from "react";
// import { createProduct } from "../../Api/product";
// import { toast } from "react-toastify";
// import { useAuth } from "../../Hooks/useAuth";

// const Products = () => {
//     const {getAccessToken} = useAuth();
//     const [loading, setLoading] = useState(false);
//     const [error, setError] = useState("");
//     const [fieldErrors, setFieldErrors] = useState({});
//     const [formData, setFormData] = useState({
//         name: "",
//         description: "",
//         price: "",
//         unit: "",
//         weightOrQuantity: "",
//         stockQty: "",
//         isPerishable: false
//     });
//     const HandleSubmit = async (e) => {
//         e.preventDefault();

//         setLoading(true);
//         setError("");
//         setFieldErrors({});

//         try {
//             const accessToken = getAccessToken();

//             await createProduct(formData, accessToken);

//             toast.success("Product is created successfully!");

//             navigate("/vendor/products");

//         } catch (error) {

//             if (error.status === 400) {
//                 setFieldErrors(error.errors || {});
//             }
//             else if (error.status === 404) {
//                 setError("No store found. Please open your shop.");
//             }
//             else {
//                 setError(error.message || "Failed to create product");
//             }

//         } finally {
//             setLoading(false);
//         }
//     };
//     const navItems = [
//         { name: "Dashboard", path: "/Vdashboard", icon: <FiGrid /> },
//         { name: "Products", path: "/vendor/products", icon: <FiShoppingBag /> },
//         { name: "Edit Product", path: "/edit-product", icon: <LuSquarePen /> },
//         { name: "Orders", path: "/vendor/orders", icon: <FiShoppingCart /> },
//         { name: "Settings", path: "/storesettings", icon: <FiSettings /> },
//     ];
//     return (
//         <div className="flex min-h-[calc(100vh-64px)] bg-blue-50">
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

//             <main className="w-full px-6 py-6 md:px-9">

//                 {/* Breadcrumb */}
//                 <div className="mb-2 flex items-center gap-2 text-xs text-gray-500">
//                     <span>Products</span>
//                     <span>›</span>
//                     <span className="text-blue-600">Add New</span>
//                 </div>

//                 {/* Page Heading */}
//                 <section className="mb-5">
//                     <h1 className="text-2xl font-semibold text-gray-900">
//                         Add New Product
//                     </h1>
//                 </section>

//                 {/* Information Notice */}
//                 <div className="mb-5 flex items-center gap-3 rounded-lg border border-indigo-100 bg-indigo-200  px-4 py-3">
//                     <span className="flex h-5 w-5 items-center justify-center rounded-full border border-indigo-500 text-xs font-bold text-indigo-600">
//                         i
//                     </span>

//                     <p className="text-xs text-blue-800 font-semibold">
//                         New products start as drafts and can be published after review.
//                     </p>
//                 </div>

//                 {/* Product Form Card */}
//                 <form onSubmit={HandleSubmit} className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">

//                     <div className="space-y-6 p-5 md:p-7">

//                         {/* Basic Information */}
//                         <section>
//                             <h2 className="mb-4 border-b border-gray-200 pb-3 text-lg font-semibold text-gray-900">
//                                 Basic Information
//                             </h2>

//                             {/* Product Name */}
//                             <div className="mb-4">
//                                 <label
//                                     htmlFor="productName"
//                                     className="mb-2 block text-xs font-medium text-gray-600"
//                                 >
//                                     Product Name <span className="text-red-500">*</span>
//                                 </label>

//                                 <input
//                                     type="text"
//                                     id="productName"
//                                     name="name"
//                                     placeholder="e.g. Organic Honeycrisp Apples"
//                                     required
//                                     className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm text-gray-700 outline-none transition placeholder:text-gray-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
//                                 />
//                             </div>

//                             {/* Description */}
//                             <div>
//                                 <label
//                                     htmlFor="description"
//                                     className="mb-2 block text-xs font-medium text-gray-600"
//                                 >
//                                     Description
//                                 </label>

//                                 <textarea
//                                     id="description"
//                                     name="description"
//                                     rows="4"
//                                     placeholder="Describe the product, its origin, and key qualities..."
//                                     className="w-full resize-none rounded-lg border border-gray-300 px-3 py-3 text-sm text-gray-700 outline-none transition placeholder:text-gray-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
//                                 />
//                             </div>
//                         </section>


//                         {/* Pricing & Inventory */}
//                         <section>
//                             <h2 className="mb-4 border-b border-gray-200 pb-3 text-lg font-semibold text-gray-900">
//                                 Pricing & Inventory
//                             </h2>

//                             <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

//                                 {/* Price */}
//                                 <div>
//                                     <label
//                                         htmlFor="price"
//                                         className="mb-2 block text-xs font-medium text-gray-600"
//                                     >
//                                         Price <span className="text-red-500">*</span>
//                                     </label>

//                                     <div className="flex items-center rounded-lg border border-gray-300 px-3 focus-within:border-indigo-500 focus-within:ring-2 focus-within:ring-indigo-100">
//                                         <span className="text-sm text-gray-400">$</span>

//                                         <input
//                                             type="number"
//                                             id="price"
//                                             name="price"
//                                             placeholder="0.00"
//                                             min="0"
//                                             step="0.01"
//                                             required
//                                             className="w-full border-0 px-2 py-2.5 text-sm text-gray-700 outline-none"
//                                         />
//                                     </div>
//                                 </div>

//                                 {/* Selling Unit */}
//                                 <div>
//                                     <label
//                                         htmlFor="unit"
//                                         className="mb-2 block text-xs font-medium text-gray-600"
//                                     >
//                                         Selling Unit <span className="text-red-500">*</span>
//                                     </label>

//                                     <select
//                                         id="unit"
//                                         name="unit"
//                                         defaultValue="kg"
//                                         required
//                                         className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-700 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
//                                     >
//                                         <option value="kg">Kg</option>
//                                         <option value="g">Gram</option>
//                                         <option value="piece">Piece</option>
//                                         <option value="dozen">Dozen</option>
//                                         <option value="liter">Liter</option>
//                                         <option value="pack">Pack</option>
//                                         <option value="pack">Each</option>
//                                         <option value="pack">Bunch</option>
//                                     </select>
//                                 </div>
                                

//                                 {/* Selling Unit */}
//                                 <div>
//                                     <label
//                                         htmlFor="unit"
//                                         className="mb-2 block text-xs font-medium text-gray-600"
//                                     >
//                                         Category <span className="text-red-500">*</span>
//                                     </label>

//                                     <select
//                                         id="unit"
//                                         name="unit"
//                                         defaultValue="kg"
//                                         required
//                                         className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-700 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
//                                     >
//                                         <option value="kg">Produce</option>
//                                         <option value="g">Bakery</option>
//                                         <option value="piece">Dairy</option>
//                                         <option value="dozen">Pantry</option>
//                                         <option value="liter">Frozen</option>

//                                     </select>
//                                 </div>


//                                 {/* Stock Quantity */}
//                                 <div>
//                                     <label
//                                         htmlFor="stockQty"
//                                         className="mb-2 block text-xs font-medium text-gray-600"
//                                     >
//                                         Stock Quantity
//                                     </label>

//                                     <input
//                                         type="number"
//                                         id="stockQty"
//                                         name="stockQty"
//                                         placeholder="0"
//                                         min="0"
//                                         defaultValue="0"
//                                         className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm text-gray-700 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
//                                     />
//                                 </div>

//                                 {/* Perishable Checkbox */}
//                                 <div className="flex items-center gap-2 pt-6">
//                                     <input
//                                         type="checkbox"
//                                         id="isPerishable"
//                                         name="isPerishable"
//                                         className="h-4 w-4 cursor-pointer accent-indigo-600"
//                                     />

//                                     <label
//                                         htmlFor="isPerishable"
//                                         className="cursor-pointer text-xs text-gray-600"
//                                     >
//                                         This product is perishable
//                                     </label>
//                                 </div>

//                             </div>
//                         </section>

//                     </div>


//                     {/* Form Footer */}
//                     <div className="flex flex-wrap items-center justify-end gap-3 border-t border-gray-200 bg-indigo-50 px-5 py-4 md:px-7">

//                         <button
//                             type="button"
//                             className="rounded-lg border border-blue-300 bg-white px-5 py-2.5 text-sm font-medium text-gray-600 transition hover:bg-gray-100"
//                         >
//                             Cancel
//                         </button>

//                         <button
//                             type="submit"
//                             className="rounded-lg bg-blue-500 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-orange-600"
//                         >
//                             Save Product
//                         </button>

//                     </div>

//                 </form>

//             </main>
//         </div>
//     )
// }

// export default Products



import {
    FiGrid,
    FiShoppingBag,
    FiShoppingCart,
    FiSettings,
    FiLogOut,
} from "react-icons/fi";
import { NavLink, useNavigate } from "react-router-dom";
import { FaStore } from "react-icons/fa";
import { LuSquarePen } from "react-icons/lu";
import { useState } from "react";
import { createProduct } from "../../Api/product";
import { toast } from "react-toastify";
import { useAuth } from "../../Hooks/useAuth";

const Products = () => {
    const { getAccessToken } = useAuth();
    const navigate = useNavigate();

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [fieldErrors, setFieldErrors] = useState({});

    const [formData, setFormData] = useState({
        name: "",
        description: "",
        price: "",
        category: "",
        unit: "",
        weightOrQuantity: "",
        stockQty: "0",
        isPerishable: false
    });

    // Handle all form input changes
    const HandleChange = (e) => {
        const { name, value, type, checked } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value
        }));
    };

    const HandleSubmit = async (e) => {
        e.preventDefault();

        setLoading(true);
        setError("");
        setFieldErrors({});

        try {
            const accessToken = getAccessToken();

            const productData = {
                ...formData,
                price: Number(formData.price),
                stockQty: Number(formData.stockQty)
            };

            await createProduct(productData, accessToken);

            toast.success("Product is created successfully!");

            navigate("/vendor/products");

        } catch (error) {
            if (error.status === 400) {
                setFieldErrors(error.errors || error.details || {});
            }
            else if (error.status === 404) {
                setError("No store found. Please open your shop.");
            }
            else {
                setError(error.message || "Failed to create product");
            }

        } finally {
            setLoading(false);
        }
    };

    const navItems = [
        { name: "Dashboard", path: "/Vdashboard", icon: <FiGrid /> },
        { name: "Products", path: "/vendor/products", icon: <FiShoppingBag /> },
        { name: "Edit Product", path: "/edit-product/:id", icon: <LuSquarePen /> },
        { name: "Orders", path: "/vendor/orders", icon: <FiShoppingCart /> },
        { name: "Settings", path: "/storesettings", icon: <FiSettings /> },
    ];

    return (
        <div className="flex min-h-[calc(100vh-64px)] bg-blue-50">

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
                                `flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition ${
                                    isActive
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

            <main className="w-full px-6 py-6 md:px-9">

                {/* Breadcrumb */}
                <div className="mb-2 flex items-center gap-2 text-xs text-gray-500">
                    <span>Products</span>
                    <span>›</span>
                    <span className="text-blue-600">Add New</span>
                </div>

                {/* Page Heading */}
                <section className="mb-5">
                    <h1 className="text-2xl font-semibold text-gray-900">
                        Add New Product
                    </h1>
                </section>

                {/* Information Notice */}
                <div className="mb-5 flex items-center gap-3 rounded-lg border border-indigo-100 bg-indigo-200 px-4 py-3">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full border border-indigo-500 text-xs font-bold text-indigo-600">
                        i
                    </span>

                    <p className="text-xs text-blue-800 font-semibold">
                        New products start as drafts and can be published after review.
                    </p>
                </div>

                {/* Product Form Card */}
                <form onSubmit={HandleSubmit} className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">

                    <div className="space-y-6 p-5 md:p-7">

                        {/* Basic Information */}
                        <section>
                            <h2 className="mb-4 border-b border-gray-200 pb-3 text-lg font-semibold text-gray-900">
                                Basic Information
                            </h2>

                            {/* Product Name */}
                            <div className="mb-4">
                                <label
                                    htmlFor="productName"
                                    className="mb-2 block text-xs font-medium text-gray-600"
                                >
                                    Product Name <span className="text-red-500">*</span>
                                </label>

                                <input
                                    type="text"
                                    id="productName"
                                    name="name"
                                    value={formData.name}
                                    onChange={HandleChange}
                                    placeholder="e.g. Organic Honeycrisp Apples"
                                    required
                                    className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm text-gray-700 outline-none transition placeholder:text-gray-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                                />
                            </div>

                            {/* Description */}
                            <div>
                                <label
                                    htmlFor="description"
                                    className="mb-2 block text-xs font-medium text-gray-600"
                                >
                                    Description
                                </label>

                                <textarea
                                    id="description"
                                    name="description"
                                    value={formData.description}
                                    onChange={HandleChange}
                                    rows="4"
                                    placeholder="Describe the product, its origin, and key qualities..."
                                    className="w-full resize-none rounded-lg border border-gray-300 px-3 py-3 text-sm text-gray-700 outline-none transition placeholder:text-gray-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                                />
                            </div>
                        </section>

                        {/* Pricing & Inventory */}
                        <section>
                            <h2 className="mb-4 border-b border-gray-200 pb-3 text-lg font-semibold text-gray-900">
                                Pricing & Inventory
                            </h2>

                            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

                                {/* Price */}
                                <div>
                                    <label
                                        htmlFor="price"
                                        className="mb-2 block text-xs font-medium text-gray-600"
                                    >
                                        Price <span className="text-red-500">*</span>
                                    </label>

                                    <div className="flex items-center rounded-lg border border-gray-300 px-3 focus-within:border-indigo-500 focus-within:ring-2 focus-within:ring-indigo-100">
                                        <span className="text-sm text-gray-400">$</span>

                                        <input
                                            type="number"
                                            id="price"
                                            name="price"
                                            value={formData.price}
                                            onChange={HandleChange}
                                            placeholder="0.00"
                                            min="0"
                                            step="0.01"
                                            required
                                            className="w-full border-0 px-2 py-2.5 text-sm text-gray-700 outline-none"
                                        />
                                    </div>
                                </div>

                                {/* Selling Unit */}
                                <div>
                                    <label
                                        htmlFor="unit"
                                        className="mb-2 block text-xs font-medium text-gray-600"
                                    >
                                        Selling Unit <span className="text-red-500">*</span>
                                    </label>

                                    <select
                                        id="unit"
                                        name="unit"
                                        value={formData.unit}
                                        onChange={HandleChange}
                                        required
                                        className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-700 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                                    >
                                        <option value="">Select unit</option>
                                        <option value="kg">Kg</option>
                                        <option value="g">Gram</option>
                                        <option value="piece">Piece / Each</option>
                                        <option value="bunch">Bunch</option>
                                        <option value="dozen">Dozen</option>
                                        <option value="liter">Liter</option>
                                        <option value="pack">Pack</option>
                                    </select>
                                </div>

                                {/* Category */}
                                <div>
                                    <label
                                        htmlFor="category"
                                        className="mb-2 block text-xs font-medium text-gray-600"
                                    >
                                        Category <span className="text-red-500">*</span>
                                    </label>

                                    <select
                                        id="category"
                                        name="category"
                                        value={formData.category}
                                        onChange={HandleChange}
                                        required
                                        className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-700 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                                    >
                                        <option value="">Select category</option>
                                        <option value="produce">Produce</option>
                                        <option value="bakery">Bakery</option>
                                        <option value="dairy">Dairy</option>
                                        <option value="pantry">Pantry</option>
                                        <option value="frozen">Frozen</option>
                                    </select>
                                </div>

                                {/* Weight or Quantity */}
                                <div>
                                    <label
                                        htmlFor="weightOrQuantity"
                                        className="mb-2 block text-xs font-medium text-gray-600"
                                    >
                                        Weight or Quantity
                                    </label>

                                    <input
                                        type="text"
                                        id="weightOrQuantity"
                                        name="weightOrQuantity"
                                        value={formData.weightOrQuantity}
                                        onChange={HandleChange}
                                        placeholder="e.g. 500g, 1kg, 1 pack"
                                        className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm text-gray-700 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                                    />
                                </div>

                                {/* Stock Quantity */}
                                <div>
                                    <label
                                        htmlFor="stockQty"
                                        className="mb-2 block text-xs font-medium text-gray-600"
                                    >
                                        Stock Quantity
                                    </label>

                                    <input
                                        type="number"
                                        id="stockQty"
                                        name="stockQty"
                                        value={formData.stockQty}
                                        onChange={HandleChange}
                                        placeholder="0"
                                        min="0"
                                        className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm text-gray-700 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                                    />
                                </div>

                                {/* Perishable Checkbox */}
                                <div className="flex items-center gap-2 pt-6">
                                    <input
                                        type="checkbox"
                                        id="isPerishable"
                                        name="isPerishable"
                                        checked={formData.isPerishable}
                                        onChange={HandleChange}
                                        className="h-4 w-4 cursor-pointer accent-indigo-600"
                                    />

                                    <label
                                        htmlFor="isPerishable"
                                        className="cursor-pointer text-xs text-gray-600"
                                    >
                                        This product is perishable
                                    </label>
                                </div>

                            </div>
                        </section>

                        {/* Error Message */}
                        {error && (
                            <p className="text-sm text-red-600">{error}</p>
                        )}

                    </div>

                    {/* Form Footer */}
                    <div className="flex flex-wrap items-center justify-end gap-3 border-t border-gray-200 bg-indigo-50 px-5 py-4 md:px-7">

                        <button
                            type="button"
                            onClick={() => navigate("/vendor/products")}
                            className="rounded-lg border border-blue-300 bg-white px-5 py-2.5 text-sm font-medium text-gray-600 transition hover:bg-gray-100"
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            disabled={loading}
                            className="rounded-lg bg-blue-500 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {loading ? "Saving..." : "Save Product"}
                        </button>

                    </div>

                </form>
            </main>
        </div>
    );
};

export default Products;
