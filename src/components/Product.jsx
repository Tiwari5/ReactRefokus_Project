import React from "react";
import Button from "./Button";

function Product({ val, index, setActive }) {
  return (
    <div
      onMouseEnter={() => setActive(index)}
      className="w-full py-20 text-white"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-3 items-center">
        
        <h1 className="text-5xl font-medium capitalize">
          {val.title}
        </h1>

        
        <div></div>

        
        <div className="w-80">
          <p className="mb-10 mt-10 opacity-80">
            {val.description}
          </p>

          <div className="flex gap-5">
            {val.live && <Button />}
            {val.case && <Button title="Case Study" />}
           </div>
           </div>
           </div>
            </div>
  );
}

export default Product;
