import React, { useState } from 'react'

const Name = () => {
 const[name,setName]=useState();
  return (
    <>
     <h1 className=" basis-24 font-bold text-xl m-4 ">My name is {name}</h1>
     <button  className=" p-2 bg-pink-200 ml-4" type="button"onClick={()=> setName("Abinaya")}>name</button> 
     <button className=" p-2 bg-pink-200 ml-4" type="button"onClick={()=> setName("velusamy")}>father name</button>
      <button className=" p-2 bg-pink-200 ml-4" type="button"onClick={()=> setName("mariyammal")}>mother name</button>
    </>
  );
}


export default Name
