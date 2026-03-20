import { configureStore } from "@reduxjs/toolkit";
import authSlice from "./AuthSlice.js";

const store = configureStore({
    reducer : {
        auth : authSlice
    }
})

console.log("store: " , store)

export default store;