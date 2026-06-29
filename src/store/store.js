
import { configureStore } from "@reduxjs/toolkit";
import ReduxCounterSlice from "./Slices/ReduxCounterSlice";
import  CounterSlice  from "./Slices/CounterSlice";
import userSlice from "./Slices/userSlice";
import commentSlice from "./Slices/commentSlice";
const store = configureStore({
    name:"store",
    reducer:{
        ReduxCounter:ReduxCounterSlice,
        counter: CounterSlice,
        newSubscriber:userSlice,
        newComments:commentSlice



    }
})

export default store;