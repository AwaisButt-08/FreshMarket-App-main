import { useEffect, useState } from "react";
import { updateProductImage } from "../../Api/product.js";
import { useAuth } from "../../Hooks/useAuth.js";

const UploadImage = ({ productId, currentUrl, onSuccess }) => {

    const { getAccessToken } = useAuth();

    const [file, setFile] = useState(null);
    const [preview, setPreview] = useState(currentUrl || "");
    const [uploading, setUploading] = useState(false);
    const [error, setError] = useState("");

    // Update preview when the existing product image changes
    useEffect(() => {
        setPreview(currentUrl || "");
    }, [currentUrl]);

    // Handle image selection
    const HandleImageChange = (e) => {
        const selectedFile = e.target.files[0];

        if (!selectedFile) return;

        setError("");

        // Check file type
        const allowedTypes = [
            "image/jpeg",
            "image/png",
            "image/webp"
        ];

        if (!allowedTypes.includes(selectedFile.type)) {
            setError("Only JPG, PNG, and WEBP images are allowed.");
            e.target.value = "";
            return;
        }

        // Check file size (5 MB)
        if (selectedFile.size > 5 * 1024 * 1024) {
            setError("Image size must be less than 5 MB.");
            e.target.value = "";
            return;
        }

        setFile(selectedFile);
        setPreview(URL.createObjectURL(selectedFile));
    };

    // Upload image
    const HandleUpload = async () => {
        if (!file) return;

        setUploading(true);
        setError("");

        try {
            const accessToken = getAccessToken();

            const response = await updateProductImage(productId, file, accessToken);

            setPreview(response.imageUrl);
            setFile(null);
            onSuccess?.(response);
        } catch (error) {
            console.log(error.message)
            setError(error.message || "Image upload failed.");
        } finally {
            setUploading(false);
        }
    };

    return (
        <div className="space-y-3">

            {/* Image preview */}
            <div className="grid h-36 place-items-center overflow-hidden rounded-lg border border-blue-200 bg-blue-50">

                {preview ? (
                    <img
                        src={preview}
                        alt="Product preview"
                        className="h-full w-full object-contain"
                    />
                ) : (
                    <span className="text-xs text-gray-500">
                        No photo
                    </span>
                )}

            </div>

            {/* File selection */}
            <label
                htmlFor={`product-image-${productId}`}
                className="cursor-pointer text-sm font-medium pr-15 text-blue-600 hover:text-blue-800"
            >
                ✎ Edit
            </label>

            <input
                id={`product-image-${productId}`}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                className="hidden"
                onChange={HandleImageChange}
            />

            {/* Error message */}
            {error && (
                <p className="text-sm text-red-600">
                    {error}
                </p>
            )}

            {/* Upload button */}
            <button
                type="button"
                onClick={HandleUpload}
                disabled={!file || uploading}
                className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
                {uploading ? "Uploading..." : "Upload Image"}
            </button>

        </div>
    );
};

export default UploadImage;