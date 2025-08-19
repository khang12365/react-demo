import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./userSlice";

const store = configureStore({
  reducer: {
    user: userReducer,
  },
  // Redux Toolkit mặc định bật Redux DevTools rồi
});

export default store;
