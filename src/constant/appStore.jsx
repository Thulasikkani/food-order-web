import cartSlice from "./cartSlice.jsx"
import { configureStore } from '@reduxjs/toolkit'

let appStore = configureStore({
  reducer: {
    cart:cartSlice
  }
})
export default appStore