// import styles
import { useState } from "react";
import "./Counter.css";

function Counter(props) {
    // pops = {
    //     name: "john",
    //     value: 10
    // }

    // let name = "Name2";
    // let value = 10;


    // ถ้ามีการเปลี่ยนค่าในอนาคตให้ตั้งตัวแปรไว้ดีกว่าไม่ต้องใส่ props ไว้ใน value
    // let value = props.value;

    //      read     write     initial value
    const [value, setValue] = useState(props.value || 0);
    // ถ้าในเป็น (0) ค่าเริ่มต้นจะเป็น 0


    function increment() {
        setValue(value + 1)
        // console.log(value)
    }

    function decrement() {
        setValue(value - 1)
        // console.log(value)
    }


    // HTML
  return (
    // ใน return ต้อง return components เดียวเลยต้องใส่ raper เช่น div
    <div className="counter-container">
      <h3 className="title">{props.name || "Counter"}</h3>
      <button className='btn btn-danger' onClick={decrement}>&minus;</button>
      <span className="value">{value}</span>
      <button className='btn btn-success' onClick={increment}>+</button>
    </div>
  );
}


export default Counter;
