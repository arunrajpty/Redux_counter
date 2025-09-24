import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { decrement, increment,reset,t_increment } from '../redux/slice/slice';


function Counter() {
     const [inc,Setinc]=useState(0)
     console.log(inc);
     
  const count = useSelector((state) => state.counter.count)
  const dispatch = useDispatch();
  const handleincrement = () => {
    if (inc == "") {
      alert('enter value')
    } else {
      var a=Number(inc)
      dispatch(t_increment(a))
    }
  }
  return (
    <div>
        <div className='container mt-5 text-center  '>
             <h3>Counter Application</h3>
        </div>
        <div className='container border border-primary mt-5 p-3  ' >
        <div className=' text-center text-primary '><h2>{count}</h2></div>
            <div className='container mt-5 d-flex justify-content-between'>
              <button className='btn btn-primary '  onClick={()=>dispatch(increment())}> Increment</button>
              <button className='btn btn-danger' onClick={()=>dispatch(reset())}>Reset</button>
              <button className='btn btn-warning ' onClick={()=>dispatch(decrement())}> Decrement</button>
            </div>
            <div className='container d-flex mt-4 justify-content-center'>
                <input onChange={(e)=>Setinc(e.target.value)}    className='border rounded bg-white ' type="text" placeholder='enter increment amount' />
                <button className='btn btn-primary ms-2' onClick={handleincrement}>Submit</button>

            </div>
        

        </div>
    </div>
  )
}

export default Counter
