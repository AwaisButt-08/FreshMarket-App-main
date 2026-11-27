import React from 'react'
import { FaFileUpload, FaStore } from 'react-icons/fa'
import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { getMyStore , updateStore} from '../../Api/stores'
import { NavLink } from 'react-router-dom'
import {
    FiGrid,
    FiShoppingBag,
    FiShoppingCart,
    FiSettings,
    FiLogOut,
} from "react-icons/fi";
import { useState } from 'react';
import { LuSquarePen } from 'react-icons/lu'

const Settings = () => {
    const [logoPreview, setLogoPreview] = useState("");
    const [logoFile, setLogoFile] = useState(null);
    const [loading , setLoading] = useState(true);
    const [error, setError] = useState("");
    const [errors, setErrors] = useState({});
    const [saving, setSaving] = useState(false);
    const [success, setSuccess] = useState("");
    const [store,setStore] = useState(null)
    const [formData, setFormData] = useState({
        name: "",
    description: "",
    address: "",
    logoUrl: ""
    })
    const [storeId, setStoreId] = useState("")
    const navigate = useNavigate();

    const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((prev) => ({
        ...prev,
        [name]: value
    }));
    };

    useEffect(() => {

    const loadStore = async () => {

        setLoading(true);

        try {
            const response = await getMyStore();

            const storeData = response;

            setStore(storeData);
            setStoreId(storeData._id);

            setFormData({
                name: storeData.name || "",
                description: storeData.description || "",
                address: storeData.address || "",
                logoUrl: storeData.logoUrl || ""
            });

        } catch (error) {

            if (error.status === 404) {

                navigate("/openShop", { replace: true });

            } else if (error.status === 401) {

                navigate("/login", { replace: true });

            } else {

                setError(error.message || "Failed to load store.");

            }

        } finally {

            setLoading(false);

        }
    };

    loadStore();

}, [navigate]);


   const handleSubmit = async (event) => {
    event.preventDefault();

    setErrors({});
    setError("");
    setSuccess("");

    if (!validateForm()) {
        return;
    }

    setSaving(true);

    try {
        const response = await updateStore(storeId, formData);

        setStore(response.store);

        setFormData({
            name: response.store.name,
            description: response.store.description,
            address: response.store.address,
            logoUrl: response.store.logoUrl
        });

        setSuccess("Changes saved successfully");

    } catch (error) {

        if (error.status === 400) {

            const newErrors = {};

            error.errors?.forEach((message) => {
                if (message.toLowerCase().includes("name")) {
                    newErrors.name = message;
                } else if (message.toLowerCase().includes("description")) {
                    newErrors.description = message;
                } else if (message.toLowerCase().includes("address")) {
                    newErrors.address = message;
                } else if (message.toLowerCase().includes("logo")) {
                    newErrors.logoUrl = message;
                }
            });

            setErrors(newErrors);

            if (Object.keys(newErrors).length === 0) {
                setError("Validation failed. Please check your inputs.");
            }

        } else if (error.status === 403) {

            setError("You are not authorized to update this store.");

        } else {

            setError(error.message || "Something went wrong. Please try again.");
        }

    } finally {
        setSaving(false);
    }
};

const validateForm = () => {
    const validationErrors = {};

    if (!formData.name.trim()) {
        validationErrors.name = "Shop name is required";
    }

    if (!formData.address.trim()) {
        validationErrors.address = "Business address is required";
    }

    setErrors(validationErrors);

    return Object.keys(validationErrors).length === 0;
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
                            end={item.path === "/vendor"}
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
                    <button
                        // onClick={onLogout}
                        className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-blue-800 transition hover:bg-red-50 hover:text-red-600"
                    >
                        <FiLogOut size={18} />
                        Logout
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="min-w-0 flex-1 px-6 py-8 md:px-10 lg:px-14">

                <div className="mx-auto max-w-4xl">

                    <div className="mb-7">
                        <h1 className="text-2xl font-bold text-gray-900">
                            Store Settings
                        </h1>

                        <p className="mt-2 text-sm text-gray-500">
                            Manage your public profile and store information.
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-5">

                        {/* Store Details */}
                        <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                            <h2 className="mb-5 text-lg font-semibold text-gray-900">
                                Store Details
                            </h2>

                            <div className="space-y-4">

                                <div>
                                    <label className="mb-2 block text-sm font-medium text-gray-700">
                                        Shop Name
                                    </label>

                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        placeholder="Enter shop name"
                                        required
                                        className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                                    />
                                </div>

                                <div>
                                    <label className="mb-2 block text-sm font-medium text-gray-700">
                                        Description
                                    </label>

                                    <textarea
                                        name="description"
                                        value={formData.description}
                                        onChange={handleChange}
                                        placeholder="Describe your store..."
                                        rows={4}
                                        className="w-full resize-none rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                                    />
                                </div>

                            </div>
                        </section>

                        {/* Business Address */}
                        <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                            <h2 className="mb-5 text-lg font-semibold text-gray-900">
                                Business Address
                            </h2>

                            <div>
                                <label className="mb-2 block text-sm font-medium text-gray-700">
                                    Address
                                </label>

                                <input
                                    type="text"
                                    name="address"
                                    value={formData.address}
                                    onChange={handleChange}
                                    placeholder="Enter business address"
                                    required
                                    className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                                />
                            </div>
                        </section>

                        {/* Store Branding */}
                        <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                            <h2 className="mb-5 text-lg font-semibold text-gray-900">
                                Store Branding
                            </h2>

                            <label className="mb-3 block text-sm font-medium text-gray-700">
                                Store Logo
                            </label>

                            <div className="flex flex-wrap items-center gap-5">

                                <div className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-lg border border-gray-200 bg-gray-50">
                                    {logoPreview ? (
                                        <img
                                            src={logoPreview}
                                            alt="Store logo"
                                            className="h-full w-full object-cover"
                                        />
                                    ) : (
                                        <FaStore size={32} className="text-gray-400" />
                                    )}
                                </div>

                                <label className="flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-blue-500 px-6 py-3 text-sm font-medium text-blue-600 transition hover:bg-emerald-50">
                                    <FaFileUpload size={17} />
                                    Upload New Logo

                                    <input
                                        type="file"
                                        accept="image/png,image/jpeg,image/webp"
                                        onChange={handleChange}
                                        className="hidden"
                                    />
                                </label>

                            </div>

                            <p className="mt-3 text-xs text-gray-400">
                                Recommended size: 256×256px. JPG, PNG, or WEBP.
                            </p>
                        </section>

                        {/* Save Button */}
                        <div className="flex justify-end pb-8">
                            <button
                                type="submit"
                                disabled={saving}
                                className="rounded-lg bg-indigo-600 px-8 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {saving ? "Saving Changes..." : "Save Changes"}
                            </button>
                        </div>

                    </form>
                </div>
            </main>
        </div>
  )
}

export default Settings
