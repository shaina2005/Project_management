import React from "react";

// const label = "";
const input = "border border-gray-300 rounded-md w-[500px]  p-2 mb-2";
function Input({ label, type, rows , cols ,...props }) {
  return (
    <div>
      <label className="text-gray-700 text-lg uppercase font-semibold ">{label}</label>
      <br></br>
      {type == "textarea" ? (
        <textarea rows={rows} cols={cols} {...props} className={input} ></textarea>
      ) : (
        <input
        type={type}
          className={`${input} h-10`}
          {...props}
        />
      )}
    </div>
  );
}

export default Input;
