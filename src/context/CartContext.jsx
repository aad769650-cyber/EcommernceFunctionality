import { createContext, useState,  } from "react"


// eslint-disable-next-line react-refresh/only-export-components
export const cartContext=createContext()

export const CartContextProvider=({children})=>{
 
 const [addToCart,setAddToCart]=useState([])
 
  const addProduct=(product)=>{


// console.log(product);
setAddToCart((prev)=>{
    // console.log(prev);
    
    const find=prev.find((curr)=>{
        return curr.product.id==product.id;
    })



    if(find){
        console.log("true");
        
return prev.map((curr)=>{
console.log(curr);

    return curr.product.id===product.id?{...curr,product,"quantity":curr.quantity+1}:curr
})
    }else{
        return ([...prev,{product,"quantity":1}])
    }
})







console.log(addToCart);













// const find=addToCart.find((curr)=>{
// // console.log(curr,product);
// return(curr.product.id===product.id)
// })
// console.log(find);


// if(find){
//     console.log(
//         "VAlue Present"
//     );
//     setAddToCart((prev)=>[...prev,{product,"quantity":2}]) 
// }
// else{
//     console.log("Val not present ");
//     setAddToCart((prev)=>[...prev,{product}]) 
// }


// setAddToCart((prev)=>{
//    console.log(prev);
   
// const find=prev.find((curr)=>{
// // console.log(curr,product);
// return(curr.product.id===product.id)
// })
//     console.log(find);
    
// if(find){
 
// return prev.map((curr)=>{
//     console.log(curr);
//     console.log(curr.product.quantity);
    
//     return curr.product.id==product.id?{...curr,"quantity":curr.quantity+1}:curr;
// })
// }else{

//     return([...prev,{product}])  
// }

// })





    // setAddToCart((prev)=>[...prev,{product}])
 }

//  console.log(addToCart);


    const handleDelete=(product)=>{
        // console.log(product.product.id);
        // console.log(addToCart);
       const updated= addToCart.filter((curr)=>{
        // console.log(curr);
        
            // console.log(curr.product.id!==product.product.id);

            return(curr.product.id!==product.product.id)
            
        })
        

        // console.log(updated);
        setAddToCart(updated)
        
    }


const increment=()=>{
    setAddToCart((prev)=>{
    console.log(prev);
  



        
return prev.map((curr)=>{
console.log(curr);

    return {...curr,"quantity":curr.quantity+1}
})
    
}

)}


const decrement=()=>{
    setAddToCart((prev)=>{
    console.log(prev);
  



        
return prev.map((curr)=>{
console.log(curr);

    return {...curr,"quantity":curr.quantity-1}
})
    
}
)}
 return(
        <>
        
       <cartContext.Provider value={{addToCart,addProduct,handleDelete,increment,decrement}}>
       {children}
       
       </cartContext.Provider> 
        </>
    )
}
// export function useCart(){
    // useContext(cartContext)
// }






