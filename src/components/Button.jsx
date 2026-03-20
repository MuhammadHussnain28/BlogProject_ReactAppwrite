import React from 'react'

function Button({
    children ,
    type = "button" ,
    bgColor = "bg-[#1E2939]",
    textColor = "text-white" ,
    className= "border border-white/10" ,
    ...props
}) {



  return (
   <button className={`px-4 py-2 rounded-lg ${bgColor} ${textColor} ${className}`} {...props} type={type}>
    {children}
   </button>
  )
}

export default Button
