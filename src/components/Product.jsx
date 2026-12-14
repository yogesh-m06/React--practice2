import React, { useEffect, useState } from 'react'
import { Link, Outlet } from 'react-router-dom'
import Login from './Login';
import Button from 'react-bootstrap/Button';

const Product = () => {
 

  return (
    <div>
       
        <Outlet/>

    </div>
  )
}

export default Product