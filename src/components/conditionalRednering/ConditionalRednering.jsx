import React from 'react'
import Logout from './Logout'
import Home from './Home'

function ConditionalRednering() {
  const isLoggedIn = true;
  console.log(isLoggedIn);
  return (
    <div>
        {isLoggedIn ? <Home /> : <Logout />}   
                    
    </div>
  )
}

export default ConditionalRednering