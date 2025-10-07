import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { decrement, increment,reset } from "../feature/counter/counter-slice.jsx";
import { useParams } from "react-router-dom";

export default function Increment() {
  const param=useParams()
  console.log(param.id)
  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();

  return (
    <>
      <h1>Counter</h1>
      <p>Count: {count}</p>
      <button onClick={() => dispatch(increment())}>+</button>
      <button onClick={() => dispatch(decrement())}>-</button>
      <div className="div">
        <button onClick={()=>dispatch(reset())}>Reset</button>
      </div>
    </>
  );
}
