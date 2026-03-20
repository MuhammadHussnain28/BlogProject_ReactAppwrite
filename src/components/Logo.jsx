import React from 'react'

// default width
function Logo({width = "100px"}) {
  return (
      <img 
      src="../../blog icon.png"
      alt='logo'
      style = {{width}}
      className='object-contain drop-shadow-[0_0_20px_rgba(99,102,241,0.45)]
'
      />
  )
}

export default Logo
