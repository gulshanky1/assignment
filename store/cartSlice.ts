import {createSlice, PayloadAction} from '@reduxjs/toolkit';

export interface Rating {
  rate: number;
  count: number;
}

export interface CartItem {
  id: number;
   title: string;
   price: number;
   description: string;
   category: string;
   image: string;
   rating: Rating;
   quantity:number;
}


interface CartState{
 items: CartItem[];
 totalQuantity: number;
 totalPrice: number;
}

const initialState: CartState = {
  items: [],
  totalQuantity: 0,
  totalPrice: 0,
}

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers:{
  
     addToCart : (state, action: PayloadAction<CartItem>) =>{
        const existing = state.items.find(item => item.id === action.payload.id);
        if(existing){
            existing.quantity += action.payload.quantity || 1;
        }else{
            state.items.push({...action.payload, 
                quantity: action.payload.quantity || 1,
            });
        }

        state.totalQuantity += action.payload.quantity || 1;
        state.totalPrice += action.payload.price * (action.payload.quantity || 1);
     },

     increaseQuantity : (state, action: PayloadAction<string | number>) =>{
        const item = state.items.find(i => i.id === action.payload);
        if(item){
            item.quantity += 1;
            state.totalQuantity +=1;
            state.totalPrice += item.price;
        }
     },
     

     //decrease quantity
     decreaseQuantity : (state, action: PayloadAction<string | number>) =>{
        const item = state.items.find(i => i.id === action.payload);
        if(item){
            if(item.quantity > 1){
                 item.quantity -= 1;
            state.totalQuantity -=1;
            state.totalPrice -= item.price;
            }else{
                state.items = state.items.filter(i => i.id !== action.payload);
                state.totalQuantity -=1;
                state.totalPrice -= item.price;
            }
           
        }
     },

     // Remove from Cart
     removeFromCart: (state, action: PayloadAction<string | number>) =>{
        const item = state.items.find(i => i.id === action.payload);
        if(item){
            state.totalPrice -= item.price * item.quantity;
            state.totalQuantity -= item.quantity;

            state.items = state.items.filter(i => i.id !== action.payload);
        }
     },

     //Clear Cart

     clearCart: (state) =>{
        state.items = [];
        state.totalPrice = 0;
        state.totalQuantity = 0;
     },


  },

});

export const {
    addToCart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    clearCart,

} = cartSlice.actions;

export default cartSlice.reducer;