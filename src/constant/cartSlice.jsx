import { createSlice } from '@reduxjs/toolkit'                     //slice is a small section of the Redux state along with its reducers and actions.
let cartSlice=createSlice({
    name:"cart",
    initialState:{
        cartList:[]
    },
    reducers:{                                                        //reducer-function that updates the state based on an action.
        addItem:(state,action)=>{                                    //state-current data stored in the Redux store.
            state.cartList.push(action.payload)                     //action-object sent using dispatch,instruction telling what to do. payload-data passed with the action.
        },
        removeItem:(state,action)=>{
            state.cartList=state.cartList.filter((x,y,z)=>x.card.info.id != action.payload.card.info.id)
        }
    }
})
export let {addItem,removeItem} = cartSlice.actions;
export default cartSlice.reducer;