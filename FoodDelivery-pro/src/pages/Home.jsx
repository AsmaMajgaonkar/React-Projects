import React, { useContext } from 'react'
import Nav from '../components/Nav'
import Categories from '../Categories'
import Card from '../components/Card'
import { food_items } from "../food";
import { dataContext } from '../context/UserContext';
import { RxCross2 } from "react-icons/rx";
import Order from '../components/Order';
import { useSelector } from 'react-redux';
import { toast } from 'react-toastify';


const Home = () => {
  
  let {category, setCategory, input, setInput, showCart, setShowCart} = useContext(dataContext)

  const filter = (foodType)=>{
    if(foodType === "All"){
      setCategory(food_items)
    }
    else{
      let newList = food_items.filter((items)=>(items.food_category === foodType))
      setCategory(newList)
    }
  }

  let items = useSelector(state=>state.cart)
  let subtotal = items.reduce((total,item)=> total+item.qty * item.price, 0)
  let deliveryFee = 20
  let taxes = subtotal*0.5/100
  let Total = Math.floor(subtotal + deliveryFee + taxes)

  return (
    <div className='bg-slate-200 w-full min-h-screen'>
      <Nav />

      {!input? <div className='flex flex-wrap justify-center items-center gap-5'>
          {Categories.map((items)=>{
            return <div className='w-34 h-34 bg-white flex flex-col items-center justify-center gap-3 text-[17px] font-semibold text-gray-600 rounded-lg shadow-xl hover:bg-green-200 cursor-pointer transition-all duration-300' key={items.name} onClick={()=>filter(items.name)}>
              {items.icon}
              {items.name}
            </div>
          })}
      </div>:null}
        
      <div className='w-full flex flex-wrap gap-7 px-5 justify-center items-center pt-8 pb-8'>
        {category.length>1 ? category.map((items)=>(
          <Card name={items.food_name} image={items.food_image} price={items.price} id={items.id} type={items.food_type}/>
          )):<div className='text-green-500 text-2xl text-center font-bold p-10'>No Dish Found</div>}
      </div>

      <div className={`w-full md:w-[35vw] h-full fixed top-0 right-0 bg-white shadow-xl p-7 transition-all duration-500 flex flex-col items-center overflow-auto ${showCart?"translate-x-0":"translate-x-full"}`}>
        <header className='w-full flex justify-between items-center'>
          <span className='text-green-500 text-[20px] font-semibold'>Order items</span>
          <span><RxCross2 className='h-6 w-6 text-green-500 text-[20px] font-bold cursor-pointer hover:text-gray-500' onClick={()=>{setShowCart(false)}}/></span>
        </header>
        {items.length>0 ? <>
          <div className='w-full mt-8 flex flex-col gap-5'>
            {items.map((item)=>(
              <Order name={item.name} price={item.price} image={item.image} id={item.id} qty={item.qty}/>
            ))}
          </div>
          <div className='w-full border-t-2 border-b-2 border-gray-400 mt-8 flex flex-col gap-2 p-6'>
            <div className='w-full flex justify-between items-center'>
              <span className='text-lg text-gray-600 font-semibold'>SubTotal</span>
              <span className='text-green-500 font-medium text-lg'>Rs {subtotal}/-</span>
            </div>
            <div className='w-full flex justify-between items-center'>
              <span className='text-lg text-gray-600 font-semibold'>Delivery Fee</span>
              <span className='text-green-500 font-medium text-lg'>Rs {deliveryFee}/-</span>
            </div>
            <div className='w-full flex justify-between items-center'>
              <span className='text-lg text-gray-600 font-semibold'>Taxes</span>
              <span className='text-green-500 font-medium text-lg'>Rs {taxes}/-</span>
            </div>
          </div>
          <div className='w-full flex justify-between items-center p-6'>
            <span className='text-xl text-gray-600 font-semibold'>Total</span>
            <span className='text-green-500 font-medium text-lg'>Rs {Total}/-</span>
          </div>
          <button className='w-[80%] bg-green-500 p-2 mt-4 rounded-lg font-bold text-white hover:bg-green-400 transition-all duration-300 cursor-pointer' onClick={()=>{ toast.success("Order Placed") }}>Place Order</button>
        </>:<div className='text-green-500 text-2xl text-center font-semibold pt-20'>Empty Cart</div>}
        
      </div>
    </div>
  )
}

export default Home