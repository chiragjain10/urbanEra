import axios from "axios";

const CLOUDINARY_URL = "https://api.cloudinary.com/v1_1/dp3nm0gjy/image/upload";
const UPLOAD_PRESET = "urban-4t7";

export const uploadImage = async (file, folder = "urban-era") => {
  if (!file) return null;

  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", UPLOAD_PRESET);
  formData.append("folder", folder);

  try {
    const response = await axios.post(CLOUDINARY_URL, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data.secure_url;
  } catch (error) {
    console.error("Cloudinary upload error:", error);
    throw new Error("Failed to upload image to Cloudinary");
  }
};
