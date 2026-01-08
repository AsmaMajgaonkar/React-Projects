import React from 'react'
import { useState } from 'react'
import { createContext } from 'react'
import { food_items } from "../food";

export const dataContext = createContext()

const UserContext = ({children}) => {

    const [category, setCategory] = useState(food_items)
    const [input, setInput] = useState("")
    const [showCart, setShowCart] = useState(false)

    const data = {
        input,
        setInput,
        category,
        setCategory,
        showCart,
        setShowCart,
    }

  return (
    <div>
        <dataContext.Provider value={data}>
            {children}
        </dataContext.Provider>
    </div>
  )
}

export default UserContext