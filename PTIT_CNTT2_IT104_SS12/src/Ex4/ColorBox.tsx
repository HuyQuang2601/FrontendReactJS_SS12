import React from "react";

interface ColorBoxProps {
  color: string; 
}

const ColorBox = ({color} : ColorBoxProps) => {
  return (
    <div
      style={{
        width: "200px",
        height: "200px",
        backgroundColor: color,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "#fff",
      }}
    >
        <h2>Box</h2>
    </div>
  );
};

export default ColorBox;
