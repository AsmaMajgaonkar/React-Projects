import React, { useContext } from 'react'
import { MdFastfood } from "react-icons/md";
import { IoSearch } from "react-icons/io5";
import { LuShoppingBag } from "react-icons/lu";
import { dataContext } from '../context/UserContext';
import { useEffect } from 'react';
import { food_items } from '../food';
import { useSelector } from 'react-redux';

const Nav = () => {

  let {input, setInput, category, setCategory, showCart, setShowCart} = useContext(dataContext)  
  useEffect(()=>{
    let newList = food_items.filter((items)=>(
      items.food_name.toLowerCase().includes(input.toLowerCase())
    ))
    setCategory(newList)
  }, [input])

  let items = useSelector(state=>state.cart)
  console.log(items);
  

  return (
    <div className='w-full h-25 flex justify-between items-center px-4 md:px-8'>
        <div className='w-15 h-15 bg-white flex justify-center items-center rounded-md shadow-md'>
            <MdFastfood className='w-9 h-9 text-green-500' />
        </div>
        <form className='w-[60%] h-15 bg-white flex items-center px-5 gap-5 rounded-md shadow-md md:w-[70%]' onSubmit={(e)=>{e.preventDefault()}}>
            <IoSearch className='w-6 h-6 text-green-500'/>
            <input type="text" placeholder='Search Items...' className='w-full outline-none text-[14px] md:text-[18px]' onChange={(e)=>{setInput(e.target.value)}} value={input} />
        </form>
        <div className='w-15 h-15 bg-white flex justify-center items-center rounded-md shadow-md relative' onClick={()=>{setShowCart(true)}}>
            <span className='absolute top-0 right-2 text-green-500 font-bold'>{items.length}</span>
            <LuShoppingBag className='w-9 h-9 text-green-500 cursor-pointer' />
        </div>
    </div>
  )
}

export default Nav