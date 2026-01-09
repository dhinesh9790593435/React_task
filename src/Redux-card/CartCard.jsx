import React from 'react'
import { increment,decrement } from './CarSlice'
import { useSelector,useDispatch } from 'react-redux'

const CartCard = () => {

    const {  quantity , price,total,name} = useSelector((state) => state.cart)
    const dispatch = useDispatch()



  return (
    <div>
        <h1>{name}</h1>
        <p>{price}</p>
        <p>{quantity}</p>
        <button onClick={() => {dispatch(increment())}}>+</button>
         <button onClick={() => {dispatch(decrement())}}>-</button>

        <p>{total}</p>
    </div>
  )
}

export default CartCard