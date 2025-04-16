import { combineReducers } from "@reduxjs/toolkit";

import counterReducer from "@/store/features/counterSlice";

const rootReducer = combineReducers({
  counter: counterReducer, //EXAMPLE
});
export default rootReducer;
