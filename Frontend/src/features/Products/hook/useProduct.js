import { createProduct, getSellerProducts,getAllProducts,getProductById,addProductVariant } from "../service/products.service";
import {useDispatch} from "react-redux";
import { setSellerProducts,setProducts } from "../state/product.slice";
export const useProduct = () => {
   const dispatch = useDispatch();

    async function handleCreateProduct(formData){

        
        try {
            const response = await createProduct(formData);
            return response.product;
        } catch (error) {
            console.error("Error creating product:", error);
            throw error;
        }
    }


    async function handleGetSellerProducts(){
        try {
            const response = await getSellerProducts();
            dispatch(setSellerProducts(response.products));
            return response.products;
        } catch (error) {
            console.error("Error fetching seller products:", error);
            throw error;
        }

    }

    async function handleGetAllProducts(){
        try {
            const response = await getAllProducts();
            dispatch(setProducts(response.products));
            return response.products;
        } catch (error) {
            console.error("Error fetching products:", error);
            throw error;
        }   
        }

  async function handleGetProductById(productId){
    try {
        const response = await getProductById(productId);    
        return response.product;
    } catch (error) {
        console.error("Error fetching product details:", error);
        throw error;
    }
    }

    async function handleAddProductVariant(productId, newProductVariant) {
        console.log("Adding product variant with data:", newProductVariant);
        const data = await addProductVariant(productId, newProductVariant);
        return data;
    }
    return { handleCreateProduct, handleGetSellerProducts, handleGetAllProducts, handleGetProductById, handleAddProductVariant };

}