// import {
//     FiGrid,
//     FiShoppingBag,
//     FiShoppingCart,
//     FiSettings,
//     FiLogOut,
// } from "react-icons/fi";
// import { NavLink } from 'react-router-dom';
// import { FaStore } from "react-icons/fa";
// import { LuSquarePen } from "react-icons/lu";
// import { useState, useEffect } from "react";
// // import { updateProduct } from "../../../../server/src/modules/products/product.service";
// import { useParams } from "react-router-dom";
// import UploadImage from "../Imagees/UploadImage";
// import { useAuth } from "../../Hooks/useAuth";
// import { getProductById } from "../../Api/product";
// import { useNavigate, useParams } from "react-router-dom";
// import { listVendorProducts } from "../../Api/product";



// // const Edit = () => {
// //     const { id } = useParams();
// //     const [publishing, setPublishing] = useState(false);
// //     const [error, setError] = useState(false);
// //     const [product, setProduct] = useState({});
// //     const [loading, setLoading] = useState(false);
// //     const [preview, setPreview] = useState("");

// //     const { getAccessToken, isLoading } = useAuth();
// //     const [formData, setFormData] = useState({
// //         name: "",
// //         description: "",
// //         price: "",
// //         unit: "",
// //         weightOrQuantity: "",
// //         stockQty: "",
// //         isPerishable: false
// //     });
// //     const HandleToggle = async (id, newValue) => {
// //         setPublishing(true)
// //         try {
// //             // 1. Update product through API
// //             await updateProduct(id, { isPublished: newValue });

// //             // 2. Update local state after successful response
// //             setProduct((prevProduct) => ({
// //                 ...prevProduct,
// //                 isPublished: newValue
// //             }));
// //         } catch (error) {

// //             // 3. Show error message
// //             setError(error.message || "Could not update product status");

// //         } finally {

// //             // 4. Always stop loading
// //             setPublishing(false);
// //         }
// //     };

// //     const HandleSubmit = async (e) => {
// //         e.preventDefault();

// //         try {
// //             await updateProduct(id, formData);

// //             // 200 → Product updated
// //             navigate("/vendor/products");

// //         } catch (error) {

// //             // 400 → Field errors
// //             if (error.status === 400) {
// //                 setFieldErrors(error.errors || {});
// //             }

// //             // 403/404 → Error banner
// //             else if (error.status === 403 || error.status === 404) {
// //                 setError(error.message);
// //             }
// //         }
// //     };

// //     const HandleChange = (e) => {
// //         const { name, value, type, checked } = e.target;

// //         setFormData((prev) => ({
// //             ...prev,
// //             [name]: type === "checkbox" ? checked : value
// //         }));
// //     };

// //     useEffect(() => {
// //         if (isLoading) return;

// //         const fetchProduct = async () => {
// //             try {
// //                 setLoading(true);
// //                 setError("");

// //                 const accessToken = getAccessToken();

// //                 if (!accessToken) return;

// //                 // 1. Get all vendor products
// //                 const response = await listVendorProducts(accessToken);

// //                 // 2. Find the product matching the URL ID
// //                 const productData = response.products.find(
// //                     (product) => product._id === id
// //                 );

// //                 // 3. Handle product not found
// //                 if (!productData) {
// //                     setError("Product not found");
// //                     return;
// //                 }

// //                 // 4. Store product information
// //                 setProduct(productData);

// //                 // 5. Prefill form fields
// //                 setFormData({
// //                     name: productData.name || "",
// //                     description: productData.description || "",
// //                     price: productData.price ?? "",
// //                     unit: productData.unit || "",
// //                     stockQty: productData.stockQty ?? "",
// //                     isPerishable: productData.isPerishable ?? false,
// //                     weightOrQuantity: productData.weightOrQuantity || ""
// //                 });

// //                 setPreview(productData.imageUrl || "");

// //             } catch (error) {
// //                 setError(error.message || "Failed to load product");
// //             } finally {
// //                 setLoading(false);
// //             }
// //         };

// //         fetchProduct();
// //     }, [id, isLoading]);





// //     const navItems = [
// //         { name: "Dashboard", path: "/Vdashboard", icon: <FiGrid /> },
// //         { name: "Products", path: "/vendor/products", icon: <FiShoppingBag /> },
// //         { name: "Edit Product", path: "/edit-product/:id", icon: <LuSquarePen /> },
// //         { name: "Orders", path: "/vendor/orders", icon: <FiShoppingCart /> },
// //         { name: "Settings", path: "/storesettings", icon: <FiSettings /> },
// //     ];

// //     return (
// //         <div className='flex min-h-[calc(100vh-64px)] bg-blue-50'>
// //             {/* Sidebar */}
// //             <aside className="flex w-64 shrink-0 flex-col border-r border-blue-200 bg-blue-100 px-5 py-7">

// //                 <div className="mb-10 flex items-center gap-3">
// //                     <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-blue-600">
// //                         <FaStore size={23} />
// //                     </div>

// //                     <div>
// //                         <h2 className="text-lg font-bold text-blue-600">
// //                             Vendor Portal
// //                         </h2>
// //                         <p className="text-xs text-gray-500">
// //                             Manage your store
// //                         </p>
// //                     </div>
// //                 </div>

// //                 <nav className="flex flex-col gap-2">
// //                     {navItems.map((item) => (
// //                         <NavLink
// //                             key={item.name}
// //                             to={item.path}
// //                             end={item.path === "/Vdashboard"}
// //                             className={({ isActive }) =>
// //                                 `flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition ${isActive
// //                                     ? "bg-blue-600 text-white"
// //                                     : "text-blue-800 hover:bg-blue-600 hover:text-white"
// //                                 }`
// //                             }
// //                         >
// //                             {item.icon}
// //                             {item.name}
// //                         </NavLink>
// //                     ))}
// //                 </nav>

// //                 <div className="mt-auto border-t border-blue-400 pt-5">
// //                     <button className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-blue-800 transition hover:bg-red-50 hover:text-red-600">
// //                         <FiLogOut size={18} />
// //                         Logout
// //                     </button>
// //                 </div>
// //             </aside>

// //             <main className="w-full px-6 py-6 md:px-9">
// //                 {/* Breadcrumb */}
// //                 <div className="mb-3 text-xs text-gray-500">
// //                     Products <span className="mx-2">›</span>
// //                     <span className="font-medium text-indigo-600">Edit Product</span>
// //                 </div>

// //                 {/* Page heading and actions */}
// //                 <form onSubmit={HandleSubmit}>
// //                     <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
// //                         <h1 className="text-xl font-bold text-gray-900">
// //                             Edit Product:{product.name}
// //                         </h1>

// //                         <div className="flex items-center gap-3">
// //                             <button
// //                                 type="button"
// //                                 className="rounded-md border border-indigo-300 bg-white px-4 py-2 text-sm font-medium text-indigo-700 hover:bg-indigo-50"
// //                             >
// //                                 Cancel
// //                             </button>
// //                             <button
// //                                 type="submit"
// //                                 className="rounded-md bg-indigo-700 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-800"
// //                             >
// //                                 Save Changes
// //                             </button>
// //                         </div>
// //                     </div>

// //                     {/* Form columns */}
// //                     <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-[minmax(0,1fr)_260px]">
// //                         {/* Left column */}

// //                         <div className="space-y-4">
// //                             {/* Basic information */}
// //                             <section className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
// //                                 <h2 className="mb-4 text-base font-semibold text-gray-900">
// //                                     Basic Information
// //                                 </h2>

// //                                 <div className="space-y-3">
// //                                     <div>
// //                                         <label
// //                                             htmlFor="product-name"
// //                                             className="mb-1 block text-xs font-medium text-gray-700"
// //                                         >
// //                                             Product Name
// //                                         </label>
// //                                         <input
// //                                             id="product-name"
// //                                             type="text"
// //                                             name="name"
// //                                             value={formData.name}
// //                                             onChange={HandleChange}
// //                                             className="w-full rounded-md border border-gray-300 bg-gray-50 px-3 py-2 text-sm text-gray-800 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
// //                                         />
// //                                     </div>

// //                                     <div>
// //                                         <label
// //                                             htmlFor="description"
// //                                             className="mb-1 block text-xs font-medium text-gray-700"
// //                                         >
// //                                             Description
// //                                         </label>
// //                                         <textarea
// //                                             id="description"
// //                                             rows={4}
// //                                             value={formData.description}
// //                                             onChange={HandleChange}
// //                                             className="w-full resize-y rounded-md border border-gray-300 bg-gray-50 px-3 py-2 text-sm leading-5 text-gray-800 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
// //                                         />
// //                                     </div>
// //                                 </div>
// //                             </section>

// //                             {/* Pricing and inventory */}
// //                             <section className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
// //                                 <h2 className="mb-4 text-base font-semibold text-gray-900">
// //                                     Pricing &amp; Inventory
// //                                 </h2>

// //                                 <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
// //                                     <div>
// //                                         <label
// //                                             htmlFor="price"
// //                                             className="mb-1 block text-xs font-medium text-gray-700"
// //                                         >
// //                                             Price
// //                                         </label>
// //                                         <div className="relative">
// //                                             <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-gray-500">
// //                                                 $
// //                                             </span>
// //                                             <input
// //                                                 id="price"
// //                                                 type="number"
// //                                                 step="0.01"
// //                                                 value={formData.price}
// //                                                 onChange={HandleChange}
// //                                                 className="w-full rounded-md border border-gray-300 bg-gray-50 py-2 pl-7 pr-3 text-sm text-gray-800 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
// //                                             />
// //                                         </div>
// //                                     </div>

// //                                     <div>
// //                                         <label
// //                                             htmlFor="unit"
// //                                             className="mb-1 block text-xs font-medium text-gray-700"
// //                                         >
// //                                             Unit
// //                                         </label>
// //                                         <select
// //                                             id="unit"
// //                                             value={formData.unit}
// //                                             onChange={HandleChange}
// //                                             className="w-full rounded-md border border-gray-300 bg-gray-50 px-3 py-2 text-sm text-gray-800 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
// //                                         >
// //                                             <option value="">Select unit</option>
// //                                             <option value="kg">Kg</option>
// //                                             <option value="g">Gram</option>
// //                                             <option value="piece">Piece / Each</option>
// //                                             <option value="dozen">Dozen</option>
// //                                             <option value="liter">Liter</option>
// //                                             <option value="pack">Pack</option>
// //                                         </select>
// //                                     </div>

// //                                     <div>
// //                                         <label
// //                                             htmlFor="category"
// //                                             className="mb-1 block text-xs font-medium text-gray-700"
// //                                         >
// //                                             Category
// //                                         </label>
// //                                         <select
// //                                             id="category"
// //                                             // defaultValue="per-lb"
// //                                             value={formData.category}
// //                                             onChange={HandleChange}
// //                                             className="w-full rounded-md border border-gray-300 bg-gray-50 px-3 py-2 text-sm text-gray-800 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
// //                                         >
// //                                             <option value="">Select category</option>
// //                                             <option value="produce">Produce</option>
// //                                             <option value="per-kg">Pantry</option>
// //                                             <option value="per-bag">Bakery</option>
// //                                             <option value="per-bag">Frozen</option>
// //                                             <option value="per-bag">Dairy</option>
// //                                         </select>
// //                                     </div>

// //                                     <div>
// //                                         <label
// //                                             htmlFor="stock-quantity"
// //                                             className="mb-1 block text-xs font-medium text-gray-700"
// //                                         >
// //                                             Stock Quantity
// //                                         </label>
// //                                         <input
// //                                             id="stock-quantity"
// //                                             type="number"
// //                                             value={formData.stockQty}
// //                                             onChange={HandleChange}
// //                                             className="w-full rounded-md border border-gray-300 bg-gray-50 px-3 py-2 text-sm text-gray-800 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
// //                                         />
// //                                     </div>
// //                                 </div>
// //                             </section>
// //                         </div>

// //                         {/* Right column */}
// //                         <aside className="space-y-4 ">
// //                             {/* Product status */}
// //                             <section className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
// //                                 <div onToggle={HandleToggle} className="flex items-center justify-between gap-3">
// //                                     <h2 className="text-base font-semibold text-gray-900">Status</h2>

// //                                     <label className="flex cursor-pointer items-center gap-2 text-xs font-medium text-gray-700">
// //                                         <input
// //                                             type="checkbox"
// //                                             className="peer sr-only"
// //                                             checked={product?.isPublished ?? false}
// //                                             onChange={(e) => HandleToggle(id, e.target.checked)}
// //                                             disabled={publishing}
// //                                         />

// //                                         <span className="relative h-5 w-9 rounded-full bg-gray-300 transition-colors peer-checked:bg-indigo-600">
// //                                             <span className="absolute left-0.5 top-0.5 h-4 w-4 rounded-full bg-white shadow transition-transform" />
// //                                         </span>

// //                                         {product?.isPublished ? "Published" : "Draft"}
// //                                     </label>
// //                                 </div>
// //                                 <p className="mt-1 text-xs text-gray-500">Visibility in store</p>
// //                             </section>

// //                             {/* Product image */}
// //                             {/* <section className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
// //                                 <div className="mb-3 flex items-center justify-between">
// //                                     <h2 className="text-base font-semibold text-gray-900">
// //                                         Product Image
// //                                     </h2>

// //                                     <label
// //                                         htmlFor="product-image"
// //                                         className="cursor-pointer text-sm font-medium text-indigo-600 hover:text-indigo-800"
// //                                     >
// //                                         ✎ Edit
// //                                     </label>

// //                                     <input
// //                                         id="product-image"
// //                                         type="file"
// //                                         accept="image/*"
// //                                         className="hidden"
// //                                         onChange={(e) => {
// //                                             const file = e.target.files[0];

// //                                             if (file) {
// //                                                 setPreview(URL.createObjectURL(file));
// //                                             }
// //                                         }}
// //                                     />
// //                                 </div>

// //                                 <div className="grid h-36 place-items-center overflow-hidden rounded-md border border-gray-200 bg-gray-50">
// //                                     {preview ? (
// //                                         <img
// //                                             src={preview}
// //                                             alt="Product preview"
// //                                             className="h-full w-full object-contain"
// //                                         />
// //                                     ) : (
// //                                         <span className="text-xs text-gray-500">
// //                                             No image selected
// //                                         </span>
// //                                     )}
// //                                 </div>
// //                             </section> */}
// //                             {/* Product image */}
// //                             <section className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
// //                                 <h2 className="mb-3 text-base font-semibold text-gray-900">
// //                                     Product Image
// //                                 </h2>

// //                                 <UploadImage
// //                                     image={preview}
// //                                     setImage={setPreview}
// //                                 />
// //                             </section>
// //                         </aside>

// //                     </div>
// //                 </form>
// //             </main>

// //         </div>
// //     )
// // }

// // export default Edit


import {
    FiGrid,
    FiShoppingBag,
    FiShoppingCart,
    FiSettings,
    FiLogOut,
} from "react-icons/fi";

import { NavLink, useParams, useNavigate } from "react-router-dom";
import { FaStore } from "react-icons/fa";
import { LuSquarePen } from "react-icons/lu";
import { useState, useEffect } from "react";

import UploadImage from "../Imagees/UploadImage";
import { useAuth } from "../../Hooks/useAuth";
import { listVendorProducts, updateProduct } from "../../Api/product";

const Edit = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const { getAccessToken, isLoading } = useAuth();

    const [publishing, setPublishing] = useState(false);
    const [error, setError] = useState("");
    const [fieldErrors, setFieldErrors] = useState({});
    const [product, setProduct] = useState({});
    const [loading, setLoading] = useState(false);
    const [preview, setPreview] = useState("");

    const [formData, setFormData] = useState({
        name: "",
        description: "",
        price: "",
        category: "",
        unit: "",
        weightOrQuantity: "",
        stockQty: "",
        isPerishable: false
    });

    // Handle product status
    const HandleToggle = async (id, newValue) => {
        setPublishing(true);
        setError("");

        try {
            const accessToken = getAccessToken();

            await updateProduct(
                id,
                { isPublished: newValue },
                accessToken
            );

            setProduct((prevProduct) => ({
                ...prevProduct,
                isPublished: newValue
            }));

        } catch (error) {
            setError(error.message || "Could not update product status");

        } finally {
            setPublishing(false);
        }
    };

    // Handle form submission
    const HandleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setFieldErrors({});

        try {
            const accessToken = getAccessToken();

            await updateProduct(id, formData, accessToken);

            navigate("/vendor/products");

        } catch (error) {

            if (error.status === 400) {
                setFieldErrors(error.errors || {});
            } else {
                setError(error.message || "Failed to update product");
            }
        }
    };

    // Handle input changes
    const HandleChange = (e) => {
        const { name, value, type, checked } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value
        }));
    };

    // Fetch existing product
    useEffect(() => {
        if (isLoading) return;

        const fetchProduct = async () => {
            try {
                setLoading(true);
                setError("");

                const accessToken = getAccessToken();

                if (!accessToken) {
                    setError("Authentication required");
                    return;
                }

                // // Get vendor products
                // const response = await listVendorProducts(accessToken);

                // // Find product using URL ID
                // const productData = response.products.find(
                //     (item) => item._id === id
                // );

                const response = await listVendorProducts(accessToken);

                const products = Array.isArray(response)
                    ? response
                    : response.products;

                const productData = products?.find(
                    (item) => item._id === id
                );

                if (!productData) {
                    setError("Product not found");
                    return;
                }

                setProduct(productData);

                // Prefill form
                setFormData({
                    name: productData.name || "",
                    description: productData.description || "",
                    price: productData.price ?? "",
                    category: productData.category || "",
                    unit: productData.unit || "",
                    stockQty: productData.stockQty ?? "",
                    isPerishable: productData.isPerishable ?? false,
                    weightOrQuantity: productData.weightOrQuantity || ""
                });

                setPreview(productData.imageUrl || "");

            } catch (error) {
                setError(error.message || "Failed to load product");

            } finally {
                setLoading(false);
            }
        };

        fetchProduct();

    }, [id, isLoading]);

    const navItems = [
        { name: "Dashboard", path: "/Vdashboard", icon: <FiGrid /> },
        { name: "Products", path: "/vendor/products", icon: <FiShoppingBag /> },
        { name: "Edit Product", path: `/edit-product/${product._id}`, icon: <LuSquarePen /> },
        { name: "Orders", path: "/vendor/orders", icon: <FiShoppingCart /> },
        { name: "Settings", path: "/storesettings", icon: <FiSettings /> },
    ];

    if (isLoading || loading) {
        return (
            <div className="flex min-h-screen items-center justify-center">
                Loading product...
            </div>
        );
    }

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

            <main className="w-full px-6 py-6 md:px-9">

                {/* Breadcrumb */}
                <div className="mb-3 text-xs text-gray-500">
                    Products <span className="mx-2">›</span>
                    <span className="font-medium text-indigo-600">Edit Product</span>
                </div>

                {error && (
                    <div className="mb-4 rounded-md bg-red-100 p-3 text-sm text-red-700">
                        {error}
                    </div>
                )}

                {/* Page heading and actions */}
                <form onSubmit={HandleSubmit}>

                    <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                        <h1 className="text-xl font-bold text-gray-900">
                            Edit Product: {product.name}
                        </h1>

                        <div className="flex items-center gap-3">

                            <button
                                type="button"
                                onClick={() => navigate("/vendor/products")}
                                className="rounded-md border border-indigo-300 bg-white px-4 py-2 text-sm font-medium text-indigo-700 hover:bg-indigo-50"
                            >
                                Cancel
                            </button>

                            <button
                                type="submit"
                                className="rounded-md bg-indigo-700 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-800"
                            >
                                Save Changes
                            </button>

                        </div>
                    </div>

                    {/* Form columns */}
                    <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-[minmax(0,1fr)_260px]">

                        {/* Left column */}
                        <div className="space-y-4">

                            {/* Basic information */}
                            <section className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">

                                <h2 className="mb-4 text-base font-semibold text-gray-900">
                                    Basic Information
                                </h2>

                                <div className="space-y-3">

                                    <div>
                                        <label htmlFor="product-name" className="mb-1 block text-xs font-medium text-gray-700">
                                            Product Name
                                        </label>

                                        <input
                                            id="product-name"
                                            name="name"
                                            type="text"
                                            value={formData.name}
                                            onChange={HandleChange}
                                            className="w-full rounded-md border border-gray-300 bg-gray-50 px-3 py-2 text-sm text-gray-800 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                                        />

                                        {fieldErrors.name && (
                                            <p className="text-xs text-red-600">{fieldErrors.name}</p>
                                        )}
                                    </div>

                                    <div>
                                        <label htmlFor="description" className="mb-1 block text-xs font-medium text-gray-700">
                                            Description
                                        </label>

                                        <textarea
                                            id="description"
                                            name="description"
                                            rows={4}
                                            value={formData.description}
                                            onChange={HandleChange}
                                            className="w-full resize-y rounded-md border border-gray-300 bg-gray-50 px-3 py-2 text-sm leading-5 text-gray-800 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                                        />

                                        {fieldErrors.description && (
                                            <p className="text-xs text-red-600">{fieldErrors.description}</p>
                                        )}
                                    </div>

                                </div>
                            </section>

                            {/* Pricing and inventory */}
                            <section className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">

                                <h2 className="mb-4 text-base font-semibold text-gray-900">
                                    Pricing &amp; Inventory
                                </h2>

                                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">

                                    <div>
                                        <label htmlFor="price" className="mb-1 block text-xs font-medium text-gray-700">
                                            Price
                                        </label>

                                        <div className="relative">
                                            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-gray-500">
                                                $
                                            </span>

                                            <input
                                                id="price"
                                                name="price"
                                                type="number"
                                                step="0.01"
                                                value={formData.price}
                                                onChange={HandleChange}
                                                className="w-full rounded-md border border-gray-300 bg-gray-50 py-2 pl-7 pr-3 text-sm text-gray-800 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                                            />
                                        </div>

                                        {fieldErrors.price && (
                                            <p className="text-xs text-red-600">{fieldErrors.price}</p>
                                        )}
                                    </div>

                                    <div>
                                        <label htmlFor="unit" className="mb-1 block text-xs font-medium text-gray-700">
                                            Unit
                                        </label>

                                        <select
                                            id="unit"
                                            name="unit"
                                            value={formData.unit}
                                            onChange={HandleChange}
                                            className="w-full rounded-md border border-gray-300 bg-gray-50 px-3 py-2 text-sm text-gray-800 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                                        >
                                            <option value="">Select unit</option>
                                            <option value="kg">Kg</option>
                                            <option value="g">Gram</option>
                                            <option value="piece">Piece / Each</option>
                                            <option value="dozen">Dozen</option>
                                            <option value="liter">Liter</option>
                                            <option value="pack">Pack</option>
                                        </select>
                                    </div>

                                    <div>
                                        <label htmlFor="category" className="mb-1 block text-xs font-medium text-gray-700">
                                            Category
                                        </label>

                                        <select
                                            id="category"
                                            name="category"
                                            value={formData.category}
                                            onChange={HandleChange}
                                            className="w-full rounded-md border border-gray-300 bg-gray-50 px-3 py-2 text-sm text-gray-800 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                                        >
                                            <option value="">Select category</option>
                                            <option value="produce">Produce</option>
                                            <option value="per-kg">Pantry</option>
                                            <option value="per-bag">Bakery</option>
                                            <option value="per-bag">Frozen</option>
                                            <option value="per-bag">Dairy</option>
                                        </select>
                                    </div>

                                    <div>
                                        <label htmlFor="stock-quantity" className="mb-1 block text-xs font-medium text-gray-700">
                                            Stock Quantity
                                        </label>

                                        <input
                                            id="stock-quantity"
                                            name="stockQty"
                                            type="number"
                                            value={formData.stockQty}
                                            onChange={HandleChange}
                                            className="w-full rounded-md border border-gray-300 bg-gray-50 px-3 py-2 text-sm text-gray-800 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                                        />
                                    </div>

                                    <div>
                                        <label htmlFor="weightOrQuantity" className="mb-1 block text-xs font-medium text-gray-700">
                                            Weight or Quantity
                                        </label>

                                        <input
                                            id="weightOrQuantity"
                                            name="weightOrQuantity"
                                            type="text"
                                            value={formData.weightOrQuantity}
                                            onChange={HandleChange}
                                            className="w-full rounded-md border border-gray-300 bg-gray-50 px-3 py-2 text-sm text-gray-800 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                                        />
                                    </div>

                                    <div className="flex items-center gap-2 pt-6">
                                        <input
                                            id="isPerishable"
                                            name="isPerishable"
                                            type="checkbox"
                                            checked={formData.isPerishable}
                                            onChange={HandleChange}
                                            className="h-4 w-4"
                                        />

                                        <label htmlFor="isPerishable" className="text-sm text-gray-700">
                                            Is Perishable
                                        </label>
                                    </div>

                                </div>
                            </section>
                        </div>

                        {/* Right column */}
                        <aside className="space-y-4">

                            {/* Product status */}
                            <section className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">

                                <div className="flex items-center justify-between gap-3">

                                    <h2 className="text-base font-semibold text-gray-900">
                                        Status
                                    </h2>

                                    <label className="flex cursor-pointer items-center gap-2 text-xs font-medium text-gray-700">

                                        <input
                                            type="checkbox"
                                            className="peer sr-only"
                                            checked={product?.isPublished ?? false}
                                            onChange={(e) => HandleToggle(id, e.target.checked)}
                                            disabled={publishing}
                                        />

                                        <span
                                            className="relative h-5 w-9 rounded-full bg-gray-300 transition-colors peer-checked:bg-indigo-600 after:absolute after:left-0.5 after:top-0.5 after:h-4 after:w-4 after:rounded-full after:bg-white after:shadow after:transition-transform peer-checked:after:translate-x-4"
                                        />

                                        {product?.isPublished ? "Published" : "Draft"}

                                    </label>
                                </div>

                                <p className="mt-1 text-xs text-gray-500">
                                    Visibility in store
                                </p>

                            </section>

                            {/* Product image */}
                            <section className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">

                                <h2 className="mb-3 text-base font-semibold text-gray-900">
                                    Product Image
                                </h2>

                                <UploadImage
                                    productId={id}
                                    currentUrl={product.imageUrl}
                                    onSuccess={(updatedProduct) => {
                                        setProduct(updatedProduct);
                                        setPreview(updatedProduct.imageUrl);
                                    }}
                                />

                            </section>

                        </aside>
                    </div>
                </form>
            </main>
        </div>
    );
};

export default Edit;

