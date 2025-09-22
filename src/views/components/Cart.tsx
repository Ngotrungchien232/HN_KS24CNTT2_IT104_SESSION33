// src/components/Cart.tsx
import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "../../store";
import { removeFromCart, updateQuantity } from "../../reducers/cartReducer";

const Cart: React.FC = () => {
  const items = useSelector((state: RootState) => state.cart.items);
  const dispatch = useDispatch();
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);

  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  // Hiển thị thông báo thành công khi có item mới được thêm
  useEffect(() => {
    if (items.length > 0) {
      setShowSuccessMessage(true);
      const timer = setTimeout(() => {
        setShowSuccessMessage(false);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [items.length]);

  return (
    <div
      style={{
        backgroundColor: "#fce4ec",
        padding: "20px",
        borderRadius: "8px",
        minWidth: "500px",
      }}
    >
      <h2
        style={{
          backgroundColor: "#e91e63",
          color: "white",
          padding: "15px",
          margin: "-20px -20px 20px -20px",
          borderRadius: "8px 8px 0 0",
          textAlign: "center",
        }}
      >
        Your Cart
      </h2>

      {showSuccessMessage && (
        <div
          style={{
            backgroundColor: "#dff0d8",
            color: "#3c763d",
            padding: "10px",
            borderRadius: "4px",
            marginBottom: "20px",
            textAlign: "left",
            border: "1px solid #d6e9c6",
          }}
        >
          Add to cart successfully
        </div>
      )}

      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          backgroundColor: "white",
          borderRadius: "8px",
          overflow: "hidden",
          boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
        }}
      >
        <thead>
          <tr style={{ backgroundColor: "#f5f5f5" }}>
            <th
              style={{
                padding: "12px",
                textAlign: "left",
                borderBottom: "1px solid #ddd",
              }}
            >
              STT
            </th>
            <th
              style={{
                padding: "12px",
                textAlign: "left",
                borderBottom: "1px solid #ddd",
              }}
            >
              Name
            </th>
            <th
              style={{
                padding: "12px",
                textAlign: "left",
                borderBottom: "1px solid #ddd",
              }}
            >
              Price
            </th>
            <th
              style={{
                padding: "12px",
                textAlign: "left",
                borderBottom: "1px solid #ddd",
              }}
            >
              Quantity
            </th>
            <th
              style={{
                padding: "12px",
                textAlign: "left",
                borderBottom: "1px solid #ddd",
              }}
            >
              Action
            </th>
          </tr>
        </thead>
        <tbody>
          {items.length === 0 ? (
            <tr>
              <td
                colSpan={5}
                style={{ textAlign: "center", color: "#666", padding: "20px" }}
              >
                Empty product in your cart
              </td>
            </tr>
          ) : (
            items.map((item, index) => (
              <tr key={item.id} style={{ borderBottom: "1px solid #eee" }}>
                <td style={{ padding: "12px" }}>{index + 1}</td>
                <td style={{ padding: "12px", fontWeight: "500" }}>
                  {item.name}
                </td>
                <td style={{ padding: "12px" }}>{item.price} USD</td>
                <td style={{ padding: "12px" }}>
                  <input
                    type="number"
                    value={item.quantity}
                    min={1}
                    onChange={(e) =>
                      dispatch(
                        updateQuantity({
                          id: item.id,
                          quantity: Number(e.target.value),
                        })
                      )
                    }
                    style={{
                      width: "60px",
                      padding: "5px",
                      border: "1px solid #ddd",
                      borderRadius: "4px",
                      textAlign: "center",
                    }}
                  />
                </td>
                <td style={{ padding: "12px" }}>
                  <div style={{ display: "flex", gap: "5px" }}>
                    <button
                      onClick={() => dispatch(removeFromCart(item.id))}
                      style={{
                        backgroundColor: "#f44336",
                        color: "white",
                        border: "none",
                        padding: "5px 10px",
                        borderRadius: "4px",
                        cursor: "pointer",
                        fontSize: "12px",
                      }}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
      {items.length > 0 && (
        <div style={{ marginTop: "20px", textAlign: "left" }}>
          <p style={{ color: "#666", margin: "10px 0" }}>
            There are {items.length} items in your shopping cart.
          </p>
          <h3
            style={{
              color: "#d9534f",
              fontSize: "20px",
              margin: "10px 0",
              fontWeight: "bold",
            }}
          >
            {total} USD
          </h3>
        </div>
      )}
    </div>
  );
};

export default Cart;
