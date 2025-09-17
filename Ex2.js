import React, { useState } from "react";

function Ex2() {
  const [color, setColor] = useState("yellow");

  return (
    <div>
      <h2> Color Picker</h2>
      <div style={{ marginBottom: 10 }}>
        <button type="button" onClick={() => setColor("red")}>Đỏ</button>
        <button type="button" onClick={() => setColor("blue")}>Xanh</button>
        <button type ="button" onClick={() => setColor("yellow")}>Vàng</button>
      </div>

      <div
        style={{
          width: 250,
          height: 250,
          border: "1px solid #000",
          backgroundColor: color,
        }}
      />
    </div>
  );
}

export default Ex2;
