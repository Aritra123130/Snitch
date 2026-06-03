import { addItem } from "../Service/cart.api";

import { useDispatch } from "react-redux";

import {addItem as addItemToCart,incrementCartItem} from '../State/Cart.slice'
import { getCart } from "../Service/cart.api";
import { setItems,setCart } from "../State/Cart.slice";
import { incrementCartItemApi } from "../Service/cart.api";
export const useCart = ()=>{
    const dispatch = useDispatch();

    async function handleAddItem(productId,variantId){
      const data = await addItem(productId,variantId)
       return data;
    }
    async function handlegetCart(){
    const data = await getCart();

    console.log("data =", data);
    console.log("data.cart =", data.cart);
    // console.log("data.cart[0] =", data.cart[0]);
    
    // console.log("DISPATCHING", data.cart);
// dispatch(setCart(data.cart[0]));

    dispatch(setCart(data.cart));
    
}
    async function handleIncrementCartItem({ productId, variantId }) {
        await incrementCartItemApi({ productId, variantId })
        dispatch(incrementCartItem({ productId, variantId }))
    }
   



    return {handleAddItem, handlegetCart, handleIncrementCartItem }
}

