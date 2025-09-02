import React, { use, useMemo } from 'react'

export default function Ex1() {
    const cartItems = [
        {   id: 1, name: "Apple", price: 8000, quantity: 3},
        {  id: 2, name: "Banana", price: 5000, quantity: 6},        
    ]
    const totalOrder = useMemo(() => {
        return cartItems.reduce((acc, currentValue) => {
            return acc + currentValue.price * currentValue.quantity
        }, 0);
    }, [cartItems])
  return (
    <div>
      <h1>Bài tập 1</h1>
      <h2>Danh sách sản phẩm trong giỏ hàng</h2>
      <ul>
        {cartItems.map((item, index) => {
            return <li key={index}>
                Tên sản phẩm: {item.name} _ 
                Giá: {item.price} _
                Số lượng: {item.quantity} _
            </li>
})}
      </ul>
      <p>Giá trị đơn hàng là: {totalOrder}</p>
    </div>
  )
}
