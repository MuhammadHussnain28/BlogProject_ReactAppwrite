import dbServiceInstance from "../AppwriteServices/dbService";
import storageServiceInstance from "../AppwriteServices/storageService";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { useState, useEffect } from "react";
import Container from "../components/container/Container";
import Button from "../components/Button";
import parse from "html-react-parser";

function PostPage() {
  const [singlePost, setSinglePost] = useState(null);
  const userData = useSelector((state) => state.auth.userData);
  console.log("userData from Post Page: " , userData)
  const navigate = useNavigate();

  const { slug } = useParams();

  const isAuthor =
    singlePost && userData ? singlePost.userId === userData.$id : false;

  console.log("isAuthor: " , isAuthor)
    
  useEffect(() => {
    if (slug) {
      dbServiceInstance.getPost(slug).then((post) => {
        if (post) {
          console.log("post: " , post)
          const image = storageServiceInstance.getFileView(post.featuredImage);
          console.log("image: " , image) // these lines
          setSinglePost(post);
        }
        else navigate("/");
      });
    } else {
      navigate("/");
    }
  }, [slug, navigate]);

  const deletePost = async () => {
    try {
      const deleting = await dbServiceInstance.deletePost(singlePost.$id);
      if (deleting) {
        console.log("deleting Post: ", deleting);
        await storageServiceInstance.deleteFile(singlePost.featuredImage);
        navigate("/");
      }
    } catch (error) {
      console.log(error.message);
      alert(error.message);
    }
  };

  return singlePost ? (
    <div className="py-12 bg-gray-50 min-h-screen">
      <Container>

        {/* Main Article Card */}
        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">

          {/* Featured Image Header */}
          <div className="w-full relative h-[400px]">
            <img
              src={storageServiceInstance.getFileView(singlePost.featuredImage)}
              alt={singlePost.title}
              className="w-full h-full object-cover"
            />

            {/* Author Controls (Glassmorphism Overlay) */}
            {isAuthor && (
              <div className="absolute top-4 right-4 flex gap-3 bg-white/70 p-2 rounded-xl backdrop-blur-md shadow-sm border border-white/50">
                <Link to={`/edit-post/${singlePost.$id}`}>
                  <Button bgColor="bg-green-500 hover:bg-green-600 transition-all font-semibold shadow-sm">
                    Edit
                  </Button>
                </Link>
                <Button
                  bgColor="bg-red-500 hover:bg-red-600 transition-all font-semibold shadow-sm"
                  onClick={deletePost}
                >
                  Delete
                </Button>
              </div>
            )}
          </div>

          {/* Article Content Area */}
          <div className="p-8 md:p-12">

            <div className="w-full mb-8 border-b border-gray-100 pb-6">
              <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight">
                {singlePost.title}
              </h1>
            </div>

            {/* The Parsed HTML Body */}
            <div className="browser-css text-gray-800 text-lg leading-relaxed overflow-x-hidden break-words">
              {parse(singlePost.content)}
            </div>

          </div>
          
        </div>
      </Container>
    </div>
  ) : null;
}

export default PostPage;
