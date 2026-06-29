
import React from 'react'
import { useSelector,useDispatch } from 'react-redux'
import{increment,decrement,reset} from '../store/Slices/ReduxCounterSlice';

const ReduxCounter = () => {
    const value= useSelector((state)=>state.ReduxCounter.count);
      const dispatch = useDispatch(); // ✅ Add this line

  return (
    <>
    <h1>ReduxCounter</h1>
    {value}
    <div style={{display:"flex",justifyContent:"center"}}>
    <button onClick={() => dispatch(increment())}>+</button>
    <button onClick={() => dispatch(decrement())}>-</button>
    <button onClick={() => dispatch(reset())}>Reset</button>
    </div>
    
   </>
  )
}

export default ReduxCounter