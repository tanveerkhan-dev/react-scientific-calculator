import { useState } from "react";

export default function Calculator() {
const [display, setDisplay] = useState("");
const [powerOn, setPowerOn] = useState(true);
const [lastSeen, setLastSeen] = useState("");

  const togglePower = (e) => {
    e.preventDefault();
    setPowerOn(!powerOn);
    if (!powerOn) setDisplay("");
  };

  const insert = (num,e) => {
    e.preventDefault();
    if (!powerOn) return;
    setDisplay(display + num);
  };

  const backValue = (e) => {
    e.preventDefault();
    setDisplay(display.slice(0, -1));
  };

  const clear = (e) => {
    e.preventDefault();
    setDisplay("");
  };

   const perc = (e)=> {
    e.preventDefault();
    if(!powerOn) return;
    try{
      const  a=parseFloat(display)
      const result=(a/100).toString();
      setDisplay(result);
      setLastSeen(result)
    }catch{
      setDisplay("error")
    }
   }

  const scientific = (type,e) => {
    e.preventDefault();
    let value = parseFloat(display);
    if (type === "sin") setDisplay(Math.sin(value).toString());
    else if (type === "cos") setDisplay(Math.cos(value).toString());
    else if (type === "tan") setDisplay(Math.tan(value).toString());
    else if (type === "pi") setDisplay(display + Math.PI.toString());
    else if (type === "sqrt") setDisplay(Math.sqrt(value).toString());
    else if (type === "log") setDisplay(Math.log10(value).toString());
    else if (type === "abs") setDisplay(Math.abs(value).toString());
    else if (type === "pow") setDisplay(Math.pow(value, 2).toString());
  };

  const equal = (e) => {
    e.preventDefault();
    if (!powerOn) return;
    try {
      const result = eval(display).toString();
      setDisplay(result);
      setLastSeen(result);
    } catch {
      setDisplay("error");
    }
  };

  return (
    <div className="w-[95vw] sm:w-[80vw] md:w-[50vw] lg:w-[30vw]  h-auto sm:h-[98vh] md:h-[60vh] lg:h-[90vh] pb-3 sm:p-5 md:pb-2 lg:pb-2 bg-[#4f5257] rounded-2xl mx-auto mt-10">
     
     
    
      <div className=" bg-[#e3e3f0] pt-8   mb-4  shadow-lg">
        <input
          type="text" disabled value={display}
          className="w-full mx-0 sm:mx-auto  h-10 sm:h-5  md:h-8 text-3xl text-black text-right    p-3  mb-2 rounded-8xl border-none focus:outline-none"
          placeholder="0"
        />
      </div>

      {/* <hr className="border-t-2 border-gray-100 mt-2" />
  
      <hr className="border-t-2 border-gray-100 mb-2 " /> */}

    
      <div className="flex justify-between mb-5 px-6">
           <button className="bg-amber-600 text-black w-14 h-12 sm:w-16 sm:h-14 rounded-lg cursor-pointer" onClick={backValue}>AC</button>
        <button className="bg-amber-600 text-black w-14 h-12 sm:w-16 sm:h-14 rounded-lg cursor-pointer" onClick={clear}>DEL</button>
        <button className="bg-green-400 text-black w-14 h-12 sm:w-16 sm:h-14 rounded-lg cursor-pointer" onClick={togglePower}>{powerOn ? "oFF" : "oN"}</button>
        <button className="bg-gray-600 text-white w-14 h-12 sm:w-16 sm:h-14 rounded-lg cursor-pointer" onClick={(e) => scientific("sin",e)}>sin</button>
      </div>

      
      <div className="flex justify-between mb-5 px-6 ">
             <button className="bg-gray-600 text-white w-14  h-12  sm:w-16 sm:h-14 rounded-lg cursor-pointer" onClick={(e) => scientific("abs",e)}>ABS</button>
        <button className="bg-gray-600 text-white w-14 h-12 sm:w-16 sm:h-14 rounded-lg cursor-pointer" onClick={(e) => scientific("tan",e)}>tan</button>

        <button className="bg-gray-600 text-white w-14 h-12 sm:w-16 sm:h-14 rounded-lg cursor-pointer" onClick={(e) => insert("/",e)}>/</button>
        <button className="bg-gray-600 text-white w-14 h-12 sm:w-16 sm:h-14 rounded-lg cursor-pointer" onClick={(e) => insert("*",e)}>*</button>
      </div>

     
      <div className="flex justify-between mb-5 px-6">
        <button className="bg-gray-600 text-white w-14 h-12 sm:w-16 sm:h-14 rounded-lg cursor-pointer" onClick={(e) => scientific("pow",e)}>^</button>
        <button className="bg-gray-600 text-white w-14 h-12 sm:w-16 sm:h-14 rounded-lg cursor-pointer" onClick={(e) => scientific("sqrt",e)}>√</button>
        <button className="bg-gray-600 text-white w-14 h-12 sm:w-16 sm:h-14 rounded-lg cursor-pointer" onClick={(e) => scientific("log",e)}>log</button>
        <button className="bg-gray-600 text-white w-14 h-12 sm:w-16 sm:h-14 rounded-lg cursor-pointer" onClick={(e) => scientific("pi",e)}>π</button>
      </div>

     
      <div className="flex justify-between mb-5 px-6">
        <button className="bg-white text-black w-14 h-12 sm:w-16 sm:h-14 rounded-lg cursor-pointer" onClick={(e) => insert("7",e)}>7</button>
        <button className="bg-white text-black w-14 h-12 sm:w-16 sm:h-14 rounded-lg cursor-pointer" onClick={(e) => insert("8",e)}>8</button>
        <button className="bg-white text-black w-14 h-12 sm:w-16 sm:h-14 rounded-lg cursor-pointer" onClick={(e) => insert("9",e)}>9</button>
        <button className="bg-white text-black w-14 h-12 sm:w-16 sm:h-14 rounded-lg cursor-pointer" onClick={(e) => insert("-",e)}>-</button>
      </div>

      <div className="flex justify-between mb-5 px-6">
        <button className="bg-white text-black w-14 h-12 sm:w-16 sm:h-14 rounded-lg cursor-pointer" onClick={(e) => insert("4",e)}>4</button>
        <button className="bg-white text-black w-14 h-12 sm:w-16 sm:h-14 rounded-lg cursor-pointer" onClick={(e) => insert("5",e)}>5</button>
        <button className="bg-white text-black w-14 h-12 sm:w-16 sm:h-14 rounded-lg cursor-pointer" onClick={(e) => insert("6",e)}>6</button>
        <button className="bg-white text-black w-14 h-12 sm:w-16 sm:h-14 rounded-lg cursor-pointer" onClick={(e) => insert("+",e)}>+</button>
      </div>

     
      <div className="flex justify-between mb-5 px-6">
        <button className="bg-white text-black w-14 h-12 sm:w-16 sm:h-14 rounded-lg cursor-pointer" onClick={(e) => insert("1",e)}>1</button>
        <button className="bg-white text-black w-14 h-12 sm:w-16 sm:h-14 rounded-lg cursor-pointer" onClick={(e) => insert("2",e)}>2</button>
        <button className="bg-white text-black w-14 h-12 sm:w-16 sm:h-14 rounded-lg cursor-pointer" onClick={(e) => insert("3,",e)}>3</button>
        <button className="bg-white text-black w-14 h-12 sm:w-16 sm:h-14 rounded-lg cursor-pointer" onClick={(e) => scientific("cos",e)}>cos</button>
      </div>

     
 <div className="flex justify-between mb-5 px-6">
    <button className="bg-white text-black w-14 h-12 sm:w-16 sm:h-14 rounded-lg cursor-pointer" onClick={(e) => insert(".",e)}>.</button>
         <button className="bg-white text-black w-14 h-12 sm:w-16 sm:h-14 rounded-lg cursor-pointer" onClick={(e) => insert("0",e)}>0</button>
        <button className="bg-white text-black w-14 h-12 sm:w-16 sm:h-14 rounded-lg cursor-pointer" onClick={perc}>%</button>
        <button className="bg-white text-black w-14 h-12 sm:w-16 sm:h-14 rounded-lg cursor-pointer" onClick={equal}>=</button>
      </div>

    </div>
  );
}
