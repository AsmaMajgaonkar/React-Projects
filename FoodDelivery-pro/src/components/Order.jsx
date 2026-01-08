import React from 'react'
import image1 from "../assets/image1.avif";
import { RiDeleteBin6Line } from "react-icons/ri";
import { useDispatch } from 'react-redux';
import { decrementQty, incrementQty, removeItem } from '../redux/cardSlice';

const Order = ({name, id, price, image, qty}) => {
    let dispatch = useDispatch()
  return (
    <div className='w-full h-30 p-2 shadow-xl flex justify-between'>
        <div className='w-[60%] h-full flex gap-3'>
            <div className='w-[55%] h-full overflow-hidden rounded-lg'>
                <img src={image} alt="" className='object-cover' />
            </div>
            <div className='w-[45%] h-full flex flex-col gap-5'>
                <div className='text-lg text-gray-600 font-semibold'>{name}</div>
                <div className='w-[95%] h-12 flex rounded-lg overflow-hidden shadow-lg text-green-500 font-bold border-2 border-green-400'>
                    <button className='w-[30%] h-full bg-white flex justify-center items-center text-xl hover:bg-gray-200' onClick={()=>{qty>1 ? dispatch(decrementQty({id:id})):1}}>-</button>
                    <span className='w-[40%] h-full bg-slate-300 flex justify-center items-center'>{qty}</span>
                    <button className='w-[30%] h-full bg-white flex justify-center items-center text-xl hover:bg-gray-200' onClick={()=>{dispatch(incrementQty({id:id}))}}>+</button>
                </div>
            </div>
        </div>
        <div className='flex flex-col justify-start items-end gap-6'>
            <span className='text-[17px] text-green-500 font-semibold'>{price}</span>
            <RiDeleteBin6Line className='w-6 h-6 text-red-500 font-semibold cursor-pointer' onClick={()=>dispatch(removeItem(id))} />
        </div>
    </div>
  )
}

export default Order