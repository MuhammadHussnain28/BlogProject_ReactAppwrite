import { useState } from 'react';
import { useDispatch } from 'react-redux';
import {Link, useNavigate } from 'react-router-dom';
import authServiceInstance from "../AppwriteServices/authService";
import { login as storeLogin } from '../store/AuthSlice';
import Input from './Input';
import Logo from './Logo';
import Button from "./Button" ;
import { useForm } from 'react-hook-form';


function Login(){

    const navigate = useNavigate();
    const dispatch = useDispatch();
    const [error , setError] = useState("")
    const {register , handleSubmit} = useForm()

    //  "data" parameter will gonna come from handleSubmmit if the data filled by the user is perfect and ready to go....   

    const loginHandler = async (data)=>{
        console.log("data from loginHandler: " , data)
        setError("")
        try {
            const session = await authServiceInstance.login(data) ;
            console.log("session: " , session)
            if(session){
                const userData = await authServiceInstance.getCurrentUser();
                console.log("userData: " , userData)
                dispatch(storeLogin(userData))
                navigate('/')
            }
        }
        catch (error) {
            setError(error.message)
            console.log(error.message)
        }

    }


    return(
        <div className='w-full flex items-center justify-center mt-7 mb-7'>

            <div className={`mx-auto w-full max-w-lg bg-gray-100 rounded-xl p-6 border border-black/10`}>

                <div className='flex justify-center'>
                    <span className='inline-block w-[120px] '>
                        <Logo width='100'/>
                    </span>
                </div>

                <h2 className='text-2xl text-center font-bold leading-tight'>Log in to your Account</h2>

                <p className='mt-1 text-center text-base text-black/60 mb-3'>
                    Don&apos;t have an account?&nbsp;
                    <Link to="/signup" className='font-medium text-blue-600 transition-all duration-200 hover:underline'>
                        Sign Up
                    </Link>
                </p>

                {error && <p className='text-red-600 font-bold tracking-wider text-center border border-red-600 p-[2px] italic bg-white'>{error}!</p> }

                <form onSubmit={handleSubmit(loginHandler)} className='mt-3'>

                    <div className='space-y-5'>

                        <Input 
                        label="Email: "
                        placeholder="jacobbethell@xyz.com"
                        type="email"
                        {...register("email" , {
                            required : true ,
                            validate : {
                                matchPattern : (value)=> /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(value) || "Email address must be a valid address"
                            }
                        })}
                        />

                        <Input
                        label="Password: "
                        type="password"
                        placeholder= "&lowast;&lowast;&lowast;&lowast;&lowast;&lowast;&lowast;&lowast;&lowast;"
                        {...register("password" , {
                            required : true
                        })}
                        />

                        <Button type='submit' className='w-full font-bold cursor-pointer hover:bg-white hover:text-[#1E2939] transition-all duration-200'>
                            Log In
                        </Button>

                    </div>

                </form>

            </div>
        </div>
    )
}



export default Login
