import React from 'react'
import logo from '../assets/OIP.jpg'
import { Link } from 'react-router-dom'


const Navbar = () => {
  return (
     <>
      <div class="flex justify-end bg-gray-200 py-2 gap-x-2 text-center  mt-2 ml-5 mr-4">
       <div class="basis-24  bg-purple-300 font-bold font-mono text-lg ">
         <Link to="/home">
            Home
         </Link>
      </div>
      <div class="basis-24 bg-purple-300  font-bold font-mono text-lg">
       <Link to="/about">About</Link>
      </div>
      <div class="basis-24 bg-purple-300  font-bold font-mono text-lg">
       <Link to="/managemenu">ManageMenu</Link></div>
      <div class="basis-24 bg-purple-300 font-bold font-mono text-lg">
        <Link to="/salesreports"> SalesReport</Link></div>
       <div class="basis-24 bg-purple-300 font-bold font-mono text-lg">
        <Link to="/name">Name</Link></div>
  </div>
    </>
  )
}

export default Navbar
