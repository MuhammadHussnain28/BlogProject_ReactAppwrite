import React, { useMemo } from 'react'
import { Link } from 'react-router-dom'
import storageServiceInstance from '../AppwriteServices/storageService'


const nameArr = ["Ali" , "Faizan" , "Hussnain" , "Mubashir" , "Hamza" , "Huzaifa" , "Uzair" , "Hammad" , "Ahmed" , "Hashir" , "Shabbir" , "Asad" , "Shahzaib" , "Umer"] ;


// 1. Destructure the new props we need from the Appwrite document
function PostCard({$id, title, featuredImage, $createdAt, content}) {

    const randomName = useMemo(()=>{
        const calculatingRandomName = nameArr[Math.floor(Math.random() * nameArr.length)];
        return calculatingRandomName;
    },[]);


  // 2. The Date Logic: Convert Appwrite's ugly timestamp into "Mar 12, 2026"
  const formattedDate = new Date($createdAt).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric"
  });

  // 3. The Read Time Logic: Strip HTML tags, count words, divide by 200 (average reading speed)
  const plainText = content ? content.replace(/<[^>]+>/g, '') : "";
  const wordCount = plainText.trim().split(/\s+/).length;
  const readTime = Math.ceil(wordCount / 200) || 1;

  return (
    // The 'group' class lets us trigger hover effects on inner elements when the card is hovered
    <Link to={`/post/${$id}`} className="block group">
      
      {/* Visual Architecture: White card, rounded, subtle border, lifts up on hover */}
      <div className='w-full bg-white rounded-2xl p-4 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 group-hover:-translate-y-1'>
        
        {/* Image Container: Perfect 16:9 ratio, zooms in slightly on hover */}
        <div className='w-full relative aspect-video mb-4 overflow-hidden rounded-xl bg-gray-50'>
          <img 
            src={storageServiceInstance.getFileView(featuredImage)} 
            alt={title} 
            className='w-full h-full object-cover transition-transform duration-500 group-hover:scale-105' 
          />
        </div>

        {/* Metadata Row: Date & Read Time */}
        <div className="flex items-center gap-3 text-xs text-gray-500 mb-3 font-medium tracking-wide">
          <span>{formattedDate}</span>
          <span className="w-1 h-1 rounded-full bg-gray-300"></span>
          <span>{readTime} min read</span>
        </div>

        {/* Title: Limits to 2 lines, changes color on hover */}
        <h2 className='text-xl font-extrabold text-gray-900 mb-3 line-clamp-2 leading-snug group-hover:text-blue-600 transition-colors'>
          {title}
        </h2>

        {/* Author Row: Adds a human element with a nice CSS avatar */}
        <div className="flex items-center gap-3 mt-4 pt-4 border-t border-gray-100">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-xs shadow-inner">
            {randomName[0]}
          </div>
          <span className="text-sm font-bold text-gray-700">{randomName}</span>
        </div>

      </div>
    </Link>
  )
}

export default PostCard;
