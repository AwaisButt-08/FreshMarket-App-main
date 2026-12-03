import React from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { FaArrowRight, FaRegEnvelope } from 'react-icons/fa'
import { MdLocationOn, MdOutlineLock, MdOutlineVisibility, MdOutlineVisibilityOff, MdStore } from 'react-icons/md'
import { useAuth } from '../../Hooks/useAuth.js'
import { toast } from 'react-toastify'
import { useState } from 'react'
import { LuLink, LuTag } from 'react-icons/lu'
import { createStore, getMyStore } from '../../Api/stores'
const OpenShop = () => {
    // const { login } = useAuth();
    const { getAccessToken } = useAuth();

    const navigate = useNavigate();
    const [description, setDescription] = useState("");
    const [name, setName] = useState("");
    const [slug, setSlug] = useState("");
    const [logoUrl, setLogoUrl] = useState("");
    const [address, setAddress] = useState("");
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false)

    const formData = {
        name,
        description,
        address,
        logoUrl,
        slug
    };


    const submitHandler = async (e) => {

        e.preventDefault();
        const validate = validateForm();

        console.log("Error message")

        if (!validate) {
            return;
        }
        setIsLoading(true);
        try {
            // const response = await createStore(formData);
            const accessToken = getAccessToken();
            const response = await createStore(formData, accessToken);

            if (response) {

                const store = await getMyStore(accessToken);

                navigate('/vendor');
            }

        } catch (error) {
            if (error.status === 400) {
                setError(error.errors || {});
            }
            else if (error.status === 409) {
                // throw new Error("Store already exists for this user")
                navigate('/storesettings')
            } else if (error.status === 401) {
                navigate('/login')
            }
            else {
                console.log(error.message);
                throw new Error("Something went wrong")
            }
        } finally {
            setIsLoading(false);
        }
    }


    const validateForm = () => {
        const errors = {};

        if (name.trim() === "") {
            errors.name = "Shop name is required";
        }

        if (address.trim() === "") {
            errors.address = "Business address is required";
        }

        if (slug.trim() === "") {
            errors.slug = "Slug is required";
        }

        setError(errors);

        if (Object.keys(errors).length > 0) {
            return false;
        }

        return true;
    };

    return (
        <div className='min-h-screen  flex items-center justify-center shadow-sm'>
            <div className="register-card bg-white w-[450px] h-[450px] text-center min-h rounded-lg rounded-y-lg overflow-y-scroll ">
                <div className='bg-blue-600 rounded-full mt-5 mx-auto flex pt-2 pb-2 text-[18px] justify-center items-center text-white w-[45px] h-[45px]'>
                    <MdStore className="text-[22px]" />
                </div>
                <h1 className="text-blue-600 text-3xl font-semibold mt-5">Open Your Shop</h1>
                <p className='text-blue-900 text-sm mb-10'>Enter your shop details to <br /> get started on the FreshMarket marketplace</p>
                <form action="" onSubmit={submitHandler} >

                    <div className='mb-4 justify-items-start relative'>
                        <h1 className=" ml-5 text-blue-800">Shop Name</h1>
                        <MdStore className="absolute left-9 top-[48px] -translate-y-1/2 text-gray-400" />
                        <input type="name" placeholder='e.g FreshMarket' className="border-2 border-blue-500 h-[45px] w-[90%] rounded-lg placeholder:text-sm pl-9 pr-3 placeholder:items-center focus:outline-none"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                        />
                    </div>


                    <div className='mb-4 justify-items-start'>
                        <h1 className=" ml-5 text-blue-800">Description</h1>

                        <textarea type="text" placeholder='Tell your customer about your products and mission' className="border-2 border-blue-500 h-[45px] w-[90%] rounded-lg placeholder:text-sm pl-2 placeholder:items-center focus:outline-none placeholder:pt-1 " value={description} onChange={(e) => setDescription(e.target.value)}
                        />
                    </div>
                    <div className='mb-4 justify-items-start relative'>
                        <h1 className=" ml-5 text-blue-800">Business Address</h1>
                        <MdLocationOn className="absolute left-9 top-[48px] -translate-y-1/2 text-gray-400" />
                        <input type="name" placeholder='174-A Millat Road' className="border-2 border-blue-500 h-[45px] w-[90%] rounded-lg placeholder:text-sm pl-9 pr-3 placeholder:items-center focus:outline-none"
                            value={address}
                            onChange={(e) => setAddress(e.target.value)}
                        />
                    </div>

                    <div className='mb-4 justify-items-start relative'>
                        <h1 className=" ml-5 text-blue-800">Slug</h1>
                        <LuTag className="absolute left-9 top-[48px] -translate-y-1/2 text-gray-400" />
                        <input type="text" placeholder='e.g frsh-mart' className="border-2 border-blue-500 h-[45px] w-[90%] rounded-lg placeholder:text-sm pl-9 pr-3 placeholder:items-center focus:outline-none placeholder:pt-1 " value={slug}
                            onChange={(e) => setSlug(e.target.value)}
                        />
                    </div>
                    {/* <div className="justify-items-start text-blue-900 ml-5">
                                <h1>Account Role</h1>
                            </div> */}
                    {isLoading ? (<div className='justify-center flex'>
                        <button type='submit' className="w-[90%] h-[45px] mt-4 font-semibold rounded-lg items-center text-white bg-blue-600 mb-4 flex justify-center gap-1">Creating Shop... <FaArrowRight className='text-sm' /></button>
                    </div>) : (<div className='justify-center flex'>
                        <button type='submit' className="w-[90%] h-[45px] mt-4 font-semibold rounded-lg items-center text-white bg-blue-600 mb-4 flex justify-center gap-1">Create Shop <FaArrowRight className='text-sm' /></button>
                    </div>)}


                    {/* <div className='flex justify-center gap-1'>
                                <p>Already have an account?{" "}</p>
                                <Link className='text-blue-600 mb-5' to='/login'>Log in</Link>
                            </div> */}

                </form>
            </div>
        </div>
    )
}

export default OpenShop
