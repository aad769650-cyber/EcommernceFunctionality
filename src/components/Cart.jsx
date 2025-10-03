import React, { useContext } from 'react'
import { cartContext } from '../context/CartContext'
import { MdDelete } from 'react-icons/md';
import { IoIosAdd } from 'react-icons/io';
import { TiMinus } from 'react-icons/ti';

const Cart = () => {
const {addToCart,handleDelete,increment,decrement}=useContext(cartContext)
   
console.log(addToCart);
return(<>
   {
 addToCart?.map((curr)=>{
    const {title,description,image,rating,price}=curr.product
   
//     console.log(curr);
    
    return(
        <div className="card">
<div className="title">{title}</div>
<div className="image"><img src={image} alt={title} /></div>
<div className="description">{description}</div>
<div className="rating">Ratings:{rating}</div>
<div className="price">Price:{price}$</div>
<div className="price">quantity:{curr.quantity}</div>
<button  className='action' onClick={()=>handleDelete(curr)}>Remove<MdDelete /></button>
<span className='btn'>
<button className="actionBtn" onClick={()=>increment()}><IoIosAdd /></button>
<button className="actionBtn" onClick={()=>decrement()}><TiMinus /></button>
</span>
<div className="total">Total Price:{(curr.quantity*price).toFixed(2)}$</div>
        </div>
    )
 })   
       }
        </>)
  
}
export default Cart