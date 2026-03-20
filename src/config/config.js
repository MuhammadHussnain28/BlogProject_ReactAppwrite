const configValues = {
    appwriteURL: String(import.meta.env.VITE_APPWRITE_URL),
    appwriteProjectID : String(import.meta.env.VITE_APPWRITE_PROJECT_ID),
    appwriteProjectName : String(import.meta.env.VITE_APPWRITE_PROJECT_NAME),
    appwriteDatabaseID : String(import.meta.env.VITE_APPWRITE_DATABASE_ID),
    appwriteCollectionID : String(import.meta.env.VITE_APPWRITE_COLLECTION_ID),
    appwriteBucketID : String(import.meta.env.VITE_APPWRITE_BUCKET_ID),
    tinyMCEApiKey : String(import.meta.env.VITE_TINYMCE_API_KEY)
}

export default configValues;