import { useEffect, useState } from "react";
import Variable from "../variable/Variable";

import "./Add.css";

function Add({aValue, bValue}) {

    const [a, setA] = useState(0);
    const [b, setB] = useState(0);

    useEffect(() => {
        setA(aValue || 0);
        setB(bValue || 0);
    }, [aValue, bValue]);

    // every change
    // useEffect(() => {

    // }, [a, b]);

    // only first load
    // useEffect(() => {

    // }, []);

  return (
    <div className="add-container">
      <h3 className="title">Add</h3>
      <h2 className="add-display">
        <span className="badge bg-primary">A = {a}</span>
        <span className="badge bg-success">A + B = { a + b}</span>
        <span className="badge bg-primary">B = {b}</span>
        </h2>
      <div className="add-Variable">
        <Variable type={'int'} name_={'A'} value={a} setValue={setA}/>
        <Variable type={'int'} name_={'B'} value={b} setValue={setB}/>
      </div>
    </div>
  );
}

export default Add;
