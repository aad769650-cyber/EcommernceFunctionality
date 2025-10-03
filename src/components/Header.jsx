import { NavLink } from "react-router"
import { IoMenu } from "react-icons/io5";
import { RxCross2 } from "react-icons/rx";
import { useEffect, useState } from "react";
import { MdOutlineDarkMode } from "react-icons/md";
export const Header=()=>{
    const [clicked,setClicked]=useState(false)
    const [dark,setDark]=useState(false)
   const [showMenu,setShowMenu]=useState(false)
   const handleClick=()=>{
    setClicked(!clicked)
    setShowMenu(!showMenu)
   }
   
   const handleThemeClick=()=>{
setDark(!dark)
   }
   useEffect(()=>{
       document.querySelectorAll(".card").forEach(curr=>curr.classList.remove("dark","light"))
    if(dark){
      document.querySelectorAll(".card").forEach(curr=>curr.classList.add("dark"))
    }else{
        document.querySelectorAll(".card").forEach(curr=>curr.classList.add("light"))
    
    }
   },[dark])
   console.log(dark);
   
    return(
        <>
<div className="navbar flex-between">


<ul className="header flex-evenly">
<li className="header_lists"><NavLink to={"/"}>Home</NavLink></li>
<li className="header_lists"><NavLink to={"/cart"}>Cart</NavLink></li>
<li className={`header_lists icon`} onClick={handleThemeClick}><MdOutlineDarkMode/></li>




</ul>
<li className="header_lists menu" onClick={handleClick}>{clicked?<RxCross2 />:<IoMenu />}</li>

</div>
{showMenu&&<div className="menubar flex-center">
    <ul className="menuUl ">
<li className="menu_list"><NavLink to={"/"}>Home</NavLink></li>
<li className="menu_list"><NavLink to={"/cart"}>Cart</NavLink></li>
<li className={`menu_list iconblack`} onClick={handleThemeClick}><MdOutlineDarkMode/></li>
</ul>
</div>


}

        </>
    )
}