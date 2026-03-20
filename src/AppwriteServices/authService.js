import configValues from "../config/config";
import { Client , Account , ID } from "appwrite";


export class AuthService {
    client = new Client();
    account;

    constructor(){
        this.client.setEndpoint(configValues.appwriteURL);
        this.client.setProject(configValues.appwriteProjectID);
        this.account = new Account(this.client)
    }

    async createAccount({email, password, name}) {
        try {
            const userAccount = await this.account.create({
                userId: ID.unique(), 
                email, 
                password, 
                name
            });

            if(userAccount){
                return this.login({email , password });
            }
            return userAccount;
        }
        catch (error) {
            throw new Error(`createAccount failed: ${error.message}`);
        }
    }

    async login({email , password}){
        try {
            // UPDATED: Pass parameters as an object
            return await this.account.createEmailPasswordSession({
                email, 
                password
            });
        } catch (error) {
            throw new Error(`Login failed: ${error.message}`);
        }
    }

    async getCurrentUser(){
        try {
            return await this.account.get();
        } catch (error) {
            console.log("Appwrite service :: getCurrentUser :: error :: ", error);
            return null;
        }
    }

    async logOut(){
        try {
           return await this.account.deleteSessions();
        }
        catch (error) {
            console.log("Appwrite service :: logout :: error", error);
        }
    }
}


const authServiceInstance = new AuthService();
console.log("authServiceInstance: " , authServiceInstance)
export default authServiceInstance;