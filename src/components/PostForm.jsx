import { useCallback , useEffect } from "react"
import { useForm } from "react-hook-form"
import Button from "./Button"
import Select from "./Select"
import RTE from "./RTE"
import Input from "./Input"
import { useNavigate } from "react-router-dom"
import { useSelector } from "react-redux"
import dbServiceInstance from "../AppwriteServices/dbService"
import storageServiceInstance from "../AppwriteServices/storageService"


function PostForm({post}) {
    console.log("post: " , post)
    const { formState : {errors} ,  register , handleSubmit , watch , setValue , control , getValues } = useForm({
        defaultValues : {
            title : post?.title || '',
            content : post?.content || '',
            slug : post?.$id || '',
            status : post?.status || ''
        }
    });


    const navigate = useNavigate();
    const userData = useSelector((state) =>{
        console.log("state: " , state);
        return state.auth.userData
    });

    console.log("userData from PostForm: " , userData)

    const submit = async (data)=> {

        console.log("data from Submit fn: " , data);
        console.log("Images of data from Submit fn: " , data.image);

        if (post) {
            const file = data.image[0] ? await storageServiceInstance.uploadFile(data.image[0]) : null ;

            if(file){
                console.log("file: " , file);
                await storageServiceInstance.deleteFile(post.featuredImage);
            }

            const updatingDBObj = {
                ...data ,
                featuredImage : file ? file.$id : undefined 
            }

            console.log("updatingDBObj: " , updatingDBObj);

            const updatingInDb = await dbServiceInstance.updatePost(post.$id , updatingDBObj);
            console.log("updatingInDb: " , updatingInDb)

            if(updatingInDb){
                navigate(`/post/${updatingInDb.$id}`)
            }

        }
        else{

            const file = await storageServiceInstance.uploadFile(data.image[0]);
            
            if(file){
                console.log("file: " , file);

                const featuredImage = file.$id ;
                const userId = userData.$id ;

                const creatingPostInDB = await dbServiceInstance.createPost({
                    ...data ,
                    featuredImage,
                    userId
                });

                
                if(creatingPostInDB){
                    console.log("creatingPostInDB: " , creatingPostInDB)
                    navigate(`/post/${creatingPostInDB.$id}`)
                }


            }

        }
    }

    const slugTransform = useCallback( (value)=>{
        
        if(value && typeof value === "string"){
            return value
            .trim()
            .toLowerCase()
            .replace(/[^a-z0-9\s]+/g, "-")  // Replace special characters with -
            .replace(/\s+/g, "-")    // Replace spaces with hyphens.
            .replace(/-+/g, "-");   // Remove duplicate hyphens.
        }
        
        return ""

    } , []);

    
    useEffect(()=>{
        const subscription = watch((value , {name})=>{
            if(name === "title"){
                setValue("slug" , slugTransform(value.title) , {shouldValidate : true} );
            }
        });

        return ()=> subscription.unsubscribe();

    } , [slugTransform , watch , setValue ]);

  return (

    <form onSubmit={handleSubmit(submit)} className="flex flex-wrap">

        <div className="w-2/3 px-2">
            <Input
                label="Title: "
                placeholder="Enter Blog Title"
                className="mb-4"
                {...register("title" , {required : true})}
            />

            {errors.title && <p className="text-red-500 text-sm mt-[-10px] mb-4">Title is required.</p>}

            <Input
                label="Slug: "
                placeholder="abc-xyz"
                className="mb-4"
                {...register("slug" , {required : true})}
                onInput={(e)=>{
                    setValue("slug" , slugTransform(e.currentTarget.value) , {shouldValidate : true})
                }}
            />

            {errors.slug && <p className="text-red-500 text-sm mt-[-10px] mb-4">Slug is required.</p>}

            <RTE label="Content: " name="content" control={control} defaultValue={getValues("content")}/>

            {errors.content && <p className="text-red-500 text-sm mt-[-10px] mb-4">Content is required.</p>}

        </div>

        <div className="w-1/3 px-2">

            <Input
                label="Featured Image: "
                type="file"
                className="mb-4"
                accept="image/png , image/jpg , image/jpeg , image/gif"
                {...register("image" , {required : !post})}
            />

            {errors.image && <p className="text-red-500 text-sm mt-[-10px] mb-4">An image is required to publish a new post.</p>}

            {post && (
                <div className="w-full mb-4">
                    <img src={storageServiceInstance.getFileView(post.featuredImage)} 
                    alt={post.title} className="rounded-lg" />
                </div>
            )}

            <Select
                options={["Active" , "Inactive"]}
                label="Status"
                className="mb-4"
                {...register("status" , {required : true})}
            />

            {errors.status && <p className="text-red-500 text-sm mt-[-10px] mb-4">Please select a status.</p>}

            <Button type="submit" bgColor={post ? "bg-green-500" : undefined} className="w-full">
                {post ? "Update" : "Publish"}
            </Button>

        </div>

    </form>

  )
}

export default PostForm