
import Card from '../components/Card'
import React, { useEffect, useState } from 'react';
import axios from 'axios';

const Home = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch data inside useEffect
    axios.get('http://localhost:3001/posts')
      .then(response => {
        setData(response.data);
        setLoading(false);
      })
      .catch(error => console.error(error));
  }, []);

  return (
    <>
     <div className=" bg-gray-50 py-2 mt-5" >
      <div className="flex">

          <div className=" bg-gray-50 mx-3 w-5/6 py-5 ml-5 ">

                <div className="p-5 grid grid-cols-4 gap-4">                     

    {data.map(post => <Card key= {post.id} des={post.des}  Name={post.fishname} price={post.price} img=""/>)}
    
      
                </div>
          </div>
         
         
                        <div className="w-1/2 bg-gray-100 py-6 mr-3">
                             <div className="flex  justify-center font-bold">
                                 <h1>CURRENT ORDER</h1>
                            </div>
                              
                              <div className="flex justify-center my-4">
                                  <div className="w-full text-center  font-bold px-3 text-mono">
                                     <h1>Cart</h1>      
                                           <table className="table-auto border border-white border-spacing-2 border-separate w-full shadow-xl bg-white " id="display-Item">
                                
                                           </table>
                              
                                   </div>
                               </div>
      
                              <div className="flex  bg-white m-5 font-bold shadow-xl p-1  ">
                                    <table className="my-2 w-full">
                                      <tr>
                                        <td>
                                          <p className="justify-end text-right">SubTotal:$</p>
                                        </td>
                                        <td className="subtotal text-center">0</td>
                                      </tr>
                                      <tr>
                                        <td>
                                          <p>Total</p>
                                        </td>
                                      </tr>
                                    </table>
                              

                              </div>


                               <div className="flex bg-white font-bold  m-5 shadow-xl p-1 ">
                                  <p>Pay Now</p>
                              </div>

                               <div  className="flex bg-white font-bold  m-5 shadow-xl p-1 ">
                            
                                <button onclick="bill()">checkout</button>
                             </div>

                       </div>
        </div>
    </div>



    </>
  )
}

export default Home
