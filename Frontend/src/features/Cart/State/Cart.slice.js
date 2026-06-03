import {createSlice } from '@reduxjs/toolkit'

const cartSlice = createSlice({
    name: 'cart',
    initialState:{
         totalPrice: null,
        currency: null,
        items:[],
    },
    reducers:{
          setCart: (state, action) => {
             console.log("SETCART ACTION =", action);
            state.items = action.payload?.items;
            state.totalPrice = action.payload?.totalprice;
            state.currency = action.payload.currency;
        },
        setItems:(state,action)=>{
            state.items=action.payload
        },
            addItem:(state,action)=>{
                state.items.push(action.payload)
            },

          incrementCartItem: (state, action) => {
    const { productId, variantId } = action.payload;

    state.items = state.items.map(item => {
        const isMatch =
            item.product._id === productId &&
            (
                variantId
                    ? item.variant === variantId
                    : !item.variant
            );

        return isMatch
            ? { ...item, quantity: item.quantity + 1 }
            : item;
    });
}
    }
})


export const {setItems,addItem,incrementCartItem,setCart}=cartSlice.actions

export default cartSlice.reducer