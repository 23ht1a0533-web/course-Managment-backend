const cloudinary = require("cloudinary").v2;

// Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Upload File
const uploadToCloudinary = async (
  filePath,
  folder = "course-management"
) => {
  try {
    const result = await cloudinary.uploader.upload(
      filePath,
      {
        folder: folder,
        resource_type: "auto",
      }
    );

    return {
      success: true,
      public_id: result.public_id,
      url: result.secure_url,
    };
  } catch (error) {
    return {
      success: false,
      message: error.message,
    };
  }
};

// Delete File
const deleteFromCloudinary = async (
  publicId
) => {
  try {
    const result =
      await cloudinary.uploader.destroy(
        publicId
      );

    return {
      success: true,
      result,
    };
  } catch (error) {
    return {
      success: false,
      message: error.message,
    };
  }
};

// Get File Details
const getFileDetails = async (
  publicId
) => {
  try {
    const result =
      await cloudinary.api.resource(
        publicId
      );

    return {
      success: true,
      data: result,
    };
  } catch (error) {
    return {
      success: false,
      message: error.message,
    };
  }
};

module.exports = {
  cloudinary,
  uploadToCloudinary,
  deleteFromCloudinary,
  getFileDetails,
};