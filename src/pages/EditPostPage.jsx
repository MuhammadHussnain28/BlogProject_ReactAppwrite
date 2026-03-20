import React from 'react'
import { useEffect , useState } from 'react'
import { useParams , useNavigate } from 'react-router-dom'
import dbServiceInstance from '../AppwriteServices/dbService'
import Container from '../components/container/Container'
import PostForm from '../components/PostForm'


function EditPostPage() {

    const [singlePost , setSinglePost] = useState(null);
    const {slug} = useParams() ;
    console.log("useParams : " , useParams())
    console.log("slug" , slug) ;
    const navigate = useNavigate();

    useEffect(()=>{

        const fetchOnePost = async ()=>{
            try {
                const post = await dbServiceInstance.getPost(slug)
                if(post){
                    setSinglePost(post)
                }

            }
            catch (error) {
                console.log(error.message)
                alert(error.message)
                navigate("/")
            }
        }

        fetchOnePost()


    } , [slug , navigate])


  return singlePost ? (
    <div className='py-8'>
        <Container>
            <PostForm post={singlePost}/>
        </Container>
    </div>

  ) : null
}

export default EditPostPage