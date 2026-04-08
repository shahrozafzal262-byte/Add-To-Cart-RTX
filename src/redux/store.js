import { configureStore } from "@reduxjs/toolkit";
import cartReduser from './slice'
import productsReducer from './productSlice'

const store = configureStore({
  reducer: {
    cart: cartReduser,
    products:productsReducer

  }
})

export default store