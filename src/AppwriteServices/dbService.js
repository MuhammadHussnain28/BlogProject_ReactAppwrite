import configValues from "../config/config";
import { Client , Databases , ID , Query } from "appwrite";

export class DBService{
    client = new Client();
    databases;

    constructor(){
        this.client
            .setEndpoint(configValues.appwriteURL)
            .setProject(configValues.appwriteProjectID);

        this.databases = new Databases(this.client)
    }

    // Slug is used as a ------>  DOCUMENT ID  <---------


    async createPost({title , content , featuredImage , status , userId , slug}){
        try {
            return await this.databases.createDocument({
                databaseId : configValues.appwriteDatabaseID ,
                collectionId : configValues.appwriteCollectionID,
                documentId:  slug,
                data : {
                    title , 
                    content , 
                    status , 
                    featuredImage , 
                    userId
                }
            })
        }
        catch (error) {
            console.log("Appwrite serive :: createPost :: error ::", error);
        }
    }


    async updatePost(slug , {title , content , featuredImage , status}){
        try {
            return await this.databases.updateDocument({
                databaseId : configValues.appwriteDatabaseID ,
                collectionId : configValues.appwriteCollectionID ,
                documentId : slug ,
                data : {
                    title ,
                    content , 
                    featuredImage ,
                    status
                }
            })
        }
        catch (error) {
            console.log("Appwrite serive :: updatePost :: error", error);
        }
    }


    async deletePost(slug){
        try {
            await this.databases.deleteDocument({
                databaseId : configValues.appwriteDatabaseID ,
                collectionId : configValues.appwriteCollectionID ,
                documentId : slug
            })
        return true;
        }

        catch (error) {
            console.log("Appwrite serive :: deletePost :: error", error);
            return false;
        }
    }


    async getPost(slug){
        try {
            return await this.databases.getDocument({
                databaseId : configValues.appwriteDatabaseID ,
                collectionId : configValues.appwriteCollectionID, 
                documentId : slug
            })    
        }
        catch (error) {
            console.log("Appwrite serive :: getPost :: error", error);
            return false
        }
    }

    async getMultiplePosts(queries = [Query.equal("status" , "active")]){
        try {
            return await this.databases.listDocuments({
                databaseId : configValues.appwriteDatabaseID ,
                collectionId : configValues.appwriteCollectionID ,
                queries
            })    
        }
        catch (error) {
            console.log("Appwrite serive :: getMultiplePosts :: error", error);
            return false
        }
    }

} 

const dbServiceInstance = new DBService() ;
console.log("dbServiceInstance: " , dbServiceInstance)
export default dbServiceInstance;