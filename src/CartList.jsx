import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { clearAllItems, removeItem ,} from './redux/slice'
import { useNavigate } from 'react-router-dom'

const CartList = () => {
    const cartSelecter = useSelector((state) => state.cart.item)
    console.log(cartSelecter)

const [cartItems,setCartItems] = useState(cartSelecter)
useEffect(()=>{
    setCartItems(cartSelecter)
},[cartSelecter])

const dispatch = useDispatch()
const navigate = useNavigate()
    const manageQuantity=(id , q)=>{
    let quantity= parseInt(q)>1?parseInt(q):1
    const cartTemItems = cartItems.map((item)=>{  
        return item.id==id?
        {...item,quantity}:item
    })
    console.log(cartTemItems)
setCartItems(cartTemItems)

    }
    const handlePlaceOrder = ()=>{
        localStorage.clear();
        dispatch(clearAllItems())
        alert('Order placed')
        navigate("/")
    }
    return (
        <>
            <div className="cart-container">
                <div className="cart-header">
                    <h2>Your cart Items</h2>
                </div>
                {
                    cartItems.length > 0 ? cartItems.map((item) => (
                        <div key={item.id}>
                            <div className="item-info">
                                <img src={item.thumbnail} alt="" />
                                <div className="item-details">
                                    <h4>{item.title}</h4>
                                    <p>{item.brand}</p>
                                </div>
                            </div>

                            <div className="item-actions">
                                <div style={{display:'flex'}}>
                                    <input onChange={(e) => manageQuantity(item.id, e.target.value)}style={{ margin: '15px' }} value={item.quantity?item.quantity:0} type="Number" placeholder="enter quantity" />
                                    <div>
                                        <span className='price'>
                                            ${(item.quantity?item.price*item.quantity:item.price).toFixed(2)}
                                            </span>
                                        <button onClick={()=>dispatch(removeItem(item))} className='btn'>Remove</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))
                        : null
                }
                <div className='cart-footer'>
                    Total : ${(cartItems.reduce((sum, item) =>item.quantity? sum + item.price*item.quantity:sum + item.price, 1)).toFixed(2)}
                </div>
              <button onClick={handlePlaceOrder} className='btn'>Place Order</button>
            </div>
        </>
    )
}

export default CartList
