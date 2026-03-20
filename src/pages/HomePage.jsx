import { useEffect , useState } from "react";
import dbServiceInstance from "../AppwriteServices/dbService";
import Container from "../components/container/Container";
import PostCard from "../components/PostCard";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";


import React from 'react'

function HomePage() {
    const [isLoading , setIsLoading] = useState(true);
    const [dbPosts , setDbPosts] = useState([]);
    const userAuthStatus = useSelector((state)=> state.auth.status);
    console.log("userAuthStatus: " , userAuthStatus)


    useEffect(()=>{
        if(userAuthStatus){
            dbServiceInstance.getMultiplePosts().then((posts)=>{
                if(posts){
                    setDbPosts(posts.documents)
                }
                setIsLoading(false)
            })
        }
        else{
            setIsLoading(false)
        }

    } , [userAuthStatus])


    // UI STATE 1: Waiting for the database OR network request
    if(isLoading){
        return(
            <div className="w-full py-8 mt-4 text-center">
                <Container>
                    <h1 className="text-2xl font-bold text-gray-600">Loading Your Feed ....</h1>
                </Container>
            </div>
        )
    }


    // UI STATE 2: The Guest User (Not logged in)
    if(!userAuthStatus){
        return(
            <div className="w-full py-16 mt-4 text-center bg-gray-50">
                <Container>
                    <div className="max-w-2xl mx-auto">

                        <h1 className="text-5xl font-extrabold text-gray-900 mb-6">
                            Welcome to the Developer Blog.
                        </h1>

                        <p className="text-lg text-gray-600 mb-8">
                            Join our community to read amazing articles, share your technical thoughts, and connect with other developers.
                        </p>

                        <Link to="/login" className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 mr-4 transition duration-200">
                            Login to Read
                        </Link>

                        <Link to="/signup" className="px-6 py-3 bg-white text-blue-600 font-semibold rounded-lg shadow-md border border-blue-600 hover:bg-gray-50 transition duration-200">
                            Create An Account
                        </Link>

                    </div>
                </Container>
            </div>
        )
    }


    // UI STATE 3: The Logged-In User (Curated Feed)
    return(
        <div className="w-full py-8">
            <Container>

                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-3xl font-bold text-gray-800">Latest Reads</h2>
                    <Link to="/all-posts" className="text-blue-600 hover:underline font-medium">
                        View All Posts &rarr;
                    </Link>
                </div>

                <hr className="my-4 border-gray-300"/>

                <div className="flex flex-wrap">
                    {dbPosts.length > 0 ? (
                        dbPosts.slice(0 , 4).map((eachPost)=>(
                            <div key={eachPost.$id} className="p-2 w-full sm:w-1/2 md:w-1/3">
                                <PostCard {...eachPost}/>
                            </div>
                        ))
                    ) : (
                        <div className="w-full text-center py-10">
                            <h1 className="text-2xl font-bold text-gray-500">
                                No posts available. Be the first to write one!
                            </h1>
                        </div>
                    )}
                </div>

            </Container>
        </div>
    )

}

export default HomePage