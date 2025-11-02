import React from 'react'
import { Navigate } from 'react-router-dom'

const ProtectNavbar = ({isLoggedIn, childern}) => {
  if(!isLoggedIn){
    return <Navigate to="/" replace />;
  }
  else{
    return childern;
  }
}

export default ProtectNavbar