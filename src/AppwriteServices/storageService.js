import configValues from "../config/config";
import { Client , Storage , ID } from "appwrite";

export class StorageService{
    client = new Client();
    bucket;

    constructor(){
        this.client
            .setEndpoint(configValues.appwriteURL)
            .setProject(configValues.appwriteProjectID)

        this.bucket = new Storage(this.client)
    }


    async uploadFile(file){
        try {
            return await this.bucket.createFile({
                bucketId : configValues.appwriteBucketID ,
                fileId: ID.unique() ,
                file
            })
        }
        catch (error) {
            console.log("Appwrite serive :: uploadFile :: error", error);
            return false
        }
    }


    async deleteFile(fileId){
        try {
            await this.bucket.deleteFile({
                bucketId : configValues.appwriteBucketID ,
                fileId,
            })
            return true;
        }
        catch (error) {
            console.log("Appwrite serive :: deleteFile :: error", error);
            return false;
        }
    }


    // returns URL , synchronously works well
    getFileView(fileId){
        return this.bucket.getFileView({
            bucketId : configValues.appwriteBucketID ,
            fileId
        })
    }

}

const storageServiceInstance = new StorageService();
console.log("storageServiceInstance: " , storageServiceInstance)
export default storageServiceInstance;
