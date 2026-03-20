import { useState } from 'react';
import { useDispatch } from 'react-redux';
import {Link, useNavigate } from 'react-router-dom';
import authServiceInstance from "../AppwriteServices/authService";
import { login as storeLogin } from '../store/AuthSlice';
import Input from './Input';
import Logo from './Logo';
import Button from "./Button" ;
import { useForm } from 'react-hook-form';


function Signup() {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const [error , setError] = useState("");
    const {register , handleSubmit} = useForm();

    const signUpHandler = async (data)=>{
        console.log("data from signUpHandler: " , data)
        setError("")
        try {
            const userACCreation = await authServiceInstance.createAccount(data);
            console.log("userACCreation: " , userACCreation);
            if(userACCreation){
                const currentUser = await authServiceInstance.getCurrentUser();
                console.log("currentUser: " , currentUser)
                if(currentUser) dispatch(storeLogin(currentUser));
                navigate("/")
            }
        }
        catch (error) {
            setError(error.message)
            console.log(error.message)
        }
    }
 

  return (
    <div className='flex items-center justify-center mt-7 mb-7'>
        <div className={`mx-auto w-full max-w-lg bg-gray-100 rounded-xl p-6 border border-black/10`}>

             <div className='flex justify-center'>
                <span className='inline-block w-[120px] '>
                    <Logo width='100'/>
                </span>
            </div>

            <h2 className="text-center text-2xl font-bold leading-tight">Sign up to create account</h2>
            
             <p className='mt-1 text-center text-base text-black/60 mb-3'>
                Already have an account?&nbsp;
                <Link to="/login" className='font-medium text-blue-600 transition-all duration-200 hover:underline'>
                    Log In
                </Link>
            </p>

            {error && <p className='text-red-600 font-bold tracking-wider text-center border border-red-600 p-[2px] italic bg-white'>{error}!</p> }

            <form onSubmit={handleSubmit(signUpHandler)} className='mt-3'>
                <div className='space-y-5'>

                    <Input 
                    label="Full Name: "
                    placeholder="Mark Chapman"
                    {...register("fullname" , {
                        required : true ,
                    })}
                    />

                    <Input
                    label="Email: "
                    placeholder="harrybrook@xyz.com"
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
                    placeholder="&lowast;&lowast;&lowast;&lowast;&lowast;&lowast;&lowast;&lowast;&lowast;"
                    {...register("password" , {
                        required : true
                    })}
                    />

                    <Button type='submit' className='w-full font-bold cursor-pointer hover:bg-white hover:text-[#1E2939] transition-all duration-200'>
                        Sign Up
                    </Button>

                </div>
            </form> 


        </div>
    </div>
  )
}

export default Signup
