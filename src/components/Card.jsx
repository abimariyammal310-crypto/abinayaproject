import React from 'react'
import{ShoppingCartIcon}from '@heroicons/react/24/outline'

const Card = (props) => {
  return (

               
    <div className='w-64  shadow-xl p-5 bg-white rounded-xl '>
     <img src={props.img} className="size-48 mx-auto"/>
      <p className='text-xl font-bold  text-center'>{props.Name}</p>
      <p className='text-justify text-gray-500 '>{props.des}</p>
      <h1 className='my-2 fond-bold'>{props.price}</h1>

        <div className=' flex gap-3  p-2 bg-purple-200'>
        <ShoppingCartIcon className='size-6'/>
        <p>Add to cart</p>
        </div>
     
    </div>
  
  
    
    
    
    
  )
}

export default Card
