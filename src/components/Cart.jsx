import React from 'react'
import { useContext } from "react";
import { CartContext } from "./CartContext";


const Cart = () => {
     const { cartItems, removeFromCart, updateCart, totalPrice } = useContext(CartContext);

  return (
    <div className ="w-1/2 bg-gray-100 py-6 mr-3">
    <div className ="flex  justify-center font-bold">
      <h1>CURRENT ORDER</h1>
    </div>
      <div className ="flex justify-center my-4">
        <div className ="w-full text-center  font-bold px-3 text-mono">
            <h1>Cart</h1>      
          <table className ="table-auto border border-white border-spacing-2 border-separate w-full shadow-xl bg-white " id="display-Item">
          
         </table>
         
         
        
      
    {cartItems.length === 0 && <p>கார்ட் காலியாக உள்ளது.</p>}
     {cartItems.map(item => (
                <div key={item.id} style={{ marginBottom: "10px" }}>
                    <b>{item.name}</b> - ₹{item.price} x {item.qty}
                    <button onClick={() => updateCart(item.id, 1)}>+</button>
                    <button onClick={() => updateCart(item.id, -1)}>-</button>
                    <button onClick={() => removeFromCart(item.id)}>delete</button>
                </div>
            ))}
  
</div>
</div>
</div>
 )
}
 
export default Cart
