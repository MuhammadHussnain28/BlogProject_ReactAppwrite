import React from 'react'
import { useEffect , useState } from 'react'
import dbServiceInstance from '../AppwriteServices/dbService'
import PostCard from '../components/PostCard'
import Container from '../components/container/Container'
import { Link } from 'react-router-dom'

function AllPostsPage() {

    const [allPosts , setAllPosts] = useState([]);
    const [isLoading , setIsLoading] = useState(true)

    console.log("allPosts: " , allPosts)

    useEffect(()=>{
        const fetchPosts = async ()=>{

            try {
                const posts = await dbServiceInstance.getMultiplePosts([])
                if (posts){
                    console.log("Core posts : " , posts)
                    setAllPosts(posts.documents)
                }
            }
            catch (error) {
                console.log(error.message)
                alert(error.message)
            }
            finally{
                setIsLoading(false)
            }
        }

        fetchPosts()

    } , [])
    

    if (isLoading) {
      return (
        <div className="flex flex-col items-center justify-center min-h-[50vh]">
          <div className="w-12 h-12 border-4 border-gray-100 border-t-blue-600 rounded-full animate-spin mb-4 shadow-sm"></div>
          <h2 className="text-xl font-bold text-gray-800 tracking-wide">
            Fetching latest articles...
          </h2>
          <p className="text-sm text-gray-500 mt-2">
            Please wait a moment while we load the feed.
          </p>
        </div>
      );
    }


    if (allPosts.length === 0) {
      return (
        <div className="flex flex-col items-center justify-center min-h-[50vh] text-center px-4">
          {/* Soft Icon Background */}
          <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mb-6 shadow-inner border border-gray-100">
            <svg
              className="w-10 h-10 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
                d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10l6 6v10a2 2 0 01-2 2z"
              ></path>
            </svg>
          </div>

          <h2 className="text-3xl font-extrabold text-gray-900 mb-3">
            No posts found
          </h2>
          <p className="text-gray-500 mb-8 max-w-md mx-auto text-lg leading-relaxed">
            It looks a little quiet here. Be the very first person to share your
            technical thoughts with the community!
          </p>

          {/* Call to Action Button */}
          <Link
            to="/add-post"
            className="px-8 py-3 bg-blue-600 text-white font-bold rounded-xl shadow-md hover:bg-blue-700 hover:shadow-lg transition-all duration-200 hover:-translate-y-1"
          >
            Write a Blog ...
          </Link>
        </div>
      );
    }

  
    return (
    <div className='w-full py-8'>
        <Container>
            {/* Added -mx-2 to slightly offset the p-2 padding so the grid perfectly aligns with the edges */}
            <div className='flex flex-wrap -mx-2'>
                {allPosts.map((eachPost)=>(
                    
                    <div className='p-2 w-full md:w-1/2 lg:w-1/3' key={eachPost.$id}>
                        <PostCard {...eachPost}/>
                    </div>
                    
                ))}
            </div>
        </Container>
    </div>
  )
}

export default AllPostsPage


 
//   return (
//     <div className='w-full py-8'>
//         <Container>
//             <div className='flex flex-wrap'>
//                 {allPosts.map((eachPost)=>(
//                     <div className='p-2 w-1/3' key={eachPost.$id}>
//                         <PostCard {...eachPost}/>
//                     </div>
//                 ))}
//             </div>
//         </Container>
//     </div>
//   )
// }

// export default AllPostsPage