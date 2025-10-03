import React, { useContext } from 'react'
import Card from "../Json/CardData.json"
import "../App.css"
import { MdAddShoppingCart } from 'react-icons/md'
import {cartContext } from '../context/CartContext.jsx'
const Home = () => {
  
  const {addToCart,addProduct}=useContext(cartContext)

  // console.log(addToCart);
  
  return (
    <>
    {/* <h1>{title}</h1> */}
    <section className="section-card">
        <div className="card-container">
       {
 Card.map((curr)=>{
    const {title,description,image,rating,price,action}=curr
    return(
        <div className="card">
<div className="title">{title}</div>
<div className="image"><img src={image} alt={title} /></div>
<div className="description">{description}</div>
<div className="rating">Ratings:{rating}</div>
<div className="price">Price:{price}$</div>
<button className="action" onClick={()=>addProduct(curr)}>{action}<MdAddShoppingCart className='cart' /></button>


        </div>
    )
 })   
       }
        </div>
    </section>
  </>
  )
}

export default Home