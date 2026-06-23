import { createSlice } from "@reduxjs/toolkit";

  const productSlice=createSlice({
    name:'product',
    initialState:{
        product:[],
        selectedProduct:null
    },
    reducers:{
        addProduct:(state,action)=>{
          state.product.push(action.payload)

        },
        editProduct(state,action){
         const index=state.product.findIndex((product)=>product._id===action.payload._id)
         if(index!==-1){
          state.product[index]=action.payload
         }
        },
        setProduct:(state,action)=>{
          state.product=action.payload
        },
        setSelectedProduct: (state, action) => {
      state.selectedProduct = action.payload;
    },
    }
  })

  
  export const {
    addProduct,
    editProduct,
    setProduct,
    setSelectedProduct
    
    
  } = productSlice.actions;
  
  export default productSlice.reducer;