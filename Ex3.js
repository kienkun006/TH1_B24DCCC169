import React, { useState } from "react";

function Ex3() {
  const products = [
    { name: "Sách", price: 10000 },
    { name: "Bút", price: 5000 },
    { name: "Vở", price: 7000 },
  ];

  const [cart, setCart] = useState([]);

  const addCart = (item) => {
    setCart([...cart, item]);
  };

  const total = cart.reduce((sum, p) => sum + p.price, 0);

  return (
    <div>
      <h2> Giỏ hàng</h2>

      <h3>Sản phẩm</h3>
      {products.map((p, i) => (
        <div key={i} style={{ marginBottom: 5 }}>
          {p.name} - {p.price}VNĐ{" "}
          <button onClick={() => addCart(p)}>Thêm vào giỏ</button>
        </div>
      ))}

      <h3>Giỏ hàng</h3>
      {cart.length === 0 ? (
        <p>Giỏ hàng đang trống</p>
      ) : (
        <ul>
          {cart.map((item, i) => (
            <li key={i}>
              {item.name} - {item.price}VNĐ
            </li>
          ))}
        </ul>
      )}

      <p><b>Tổng tiền:</b> {total}đ</p>
    </div>
  );
}

export default Ex3;
