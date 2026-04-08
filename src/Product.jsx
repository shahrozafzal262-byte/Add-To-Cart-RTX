import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addItem, removeItem } from './redux/slice'
import { fetchproduct } from './redux/productSlice'

const Product = () => {

  const dispatch = useDispatch()
  useEffect(() => {
    dispatch(fetchproduct())
  }, [])

  const productselector = useSelector((state) => state.products.item)
  console.log(productselector);

  const cartselector = useSelector((state)=>state.cart.item)
console.log(cartselector.length)
  return (
    <>
      <div className="grid">
        {
          productselector.length && productselector.map((item) => {
            
            return( 
            <div className='card' key={item.id}>
              <img src={item.thumbnail} alt="" />
              <div className="content">
                <div className='title'>{item.title}</div>
                <div className='brand'>{item.brand}</div>
                <div className='price'>{item.price}</div>
                <div className='rating'>{item.rating}</div>

                {
                  cartselector.find(cartItem => cartItem.id === item.id)?
                
                <button onClick={()=>dispatch(removeItem(item))} className='btn remove-button'>Remove from cart</button>
                    :
                <button onClick={()=>dispatch(addItem(item))} className='btn'>Add To Cart</button>

                
                }
                
              </div>
            </div>
            )
          })
        }

      </div>
    </>
  )
}

export default Product
