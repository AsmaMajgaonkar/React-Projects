import React from 'react'
import { LuLeafyGreen } from "react-icons/lu";
import { GiChickenOven } from "react-icons/gi";
import { useDispatch } from "react-redux";
import { addItem } from '../redux/cardSlice';
import { toast } from 'react-toastify';

const Card = ({name, image, id, price, type}) => {
  let dispatch = useDispatch()
  return (
    <div className='w-70 h-90 bg-white p-2 rounded-lg flex flex-col gap-2 shadow-lg hover:border-3 border-green-300'>
        <div className='w-full h-[60%] overflow-hidden rounded-lg'>
            <img src={image} alt={name} className='object-cover' />
        </div>
        <div>
            <h1 className='text-2xl font-semibold'>{name}</h1>
        </div>
        <div className='w-full flex justify-between items-center'>
            <div className='text-lg font-semibold text-green-500'>Rs {price}</div>
            <div className='flex items-center justify-center gap-2 text-green-500 text-xl font-semibold'>{type === "veg" ? <LuLeafyGreen /> : <GiChickenOven />}<span>{type}</span></div>
        </div>
        <button className='w-full bg-green-500 p-2 mt-1 rounded-lg font-bold text-white hover:bg-green-400 transition-all duration-300 cursor-pointer' onClick={()=>{dispatch(addItem({id:id, name:name, price:price, image:image, qty:1})); toast.success(`${name} added...`)}}>Add to Dish</button>
    </div>
  )
}

export default Card