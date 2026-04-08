import { createSlice } from "@reduxjs/toolkit"


const initialState = {
    item:localStorage.getItem('cart')?JSON.parse(localStorage.getItem('cart')):[]
}

const addToCart = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        addItem: (state,action) =>{
            // state.value += 1;
            console.log(action.payload);
            state.item.push(action.payload)
            localStorage.setItem('cart',JSON.stringify(state.item))
        },
         removeItem: (state,action) =>{
            const cartData = state.item.filter(item => item.id !== action.payload.id);
            state.item = cartData;
            localStorage.setItem('cart',JSON.stringify(cartData))
        },
         clearAllItems: (state) =>{
            state.item=[]
        }
    }
})

export const {addItem,removeItem,clearAllItems} = addToCart.actions;
export default addToCart.reducer