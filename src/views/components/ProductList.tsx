import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../store";
import { addToCartWithQuantity } from "../../reducers/cartReducer";

const ProductList: React.FC = () => {
  const products = useSelector((state: RootState) => state.products.products);
  const dispatch = useDispatch();
  const [quantities, setQuantities] = useState<Record<number, number>>({});

  const handleChangeQuantity = (id: number, value: number) => {
    setQuantities((prev) => ({ ...prev, [id]: Math.max(1, value) }));
  };

  const handleAdd = (id: number, name: string, price: number) => {
    const quantity = quantities[id] ?? 1;
    dispatch(addToCartWithQuantity({ id, name, price, quantity }));
  };

  return (
    <div style={{ border: "1px solid #ddd", borderRadius: 8 }}>
      <h2
        style={{
          background: "#2c6faf",
          color: "#fff",
          padding: 12,
          margin: 0,
          borderRadius: "8px 8px 0 0",
          textAlign: "left",
        }}
      >
        List Products
      </h2>
      <div style={{ padding: 16 }}>
        {products.map((p) => (
          <div
            key={p.id}
            style={{
              display: "grid",
              gridTemplateColumns: "120px 1fr 80px 100px",
              alignItems: "center",
              gap: 16,
              padding: "12px 0",
              borderBottom: "1px solid #eee",
            }}
          >
            <div style={{ textAlign: "center" }}>
              <img
                src={p.image}
                alt={p.name}
                style={{
                  width: 110,
                  height: 80,
                  objectFit: "cover",
                  borderRadius: 6,
                }}
              />
            </div>
            <div style={{ textAlign: "left" }}>
              <div style={{ fontSize: 18, fontWeight: 600, marginBottom: 6 }}>
                {p.name}
              </div>
              <div style={{ color: "#555", fontSize: 14 }}>{p.description}</div>
            </div>
            <div>
              <input
                type="number"
                min={1}
                value={quantities[p.id] ?? 1}
                onChange={(e) =>
                  handleChangeQuantity(p.id, Number(e.target.value))
                }
                style={{
                  width: 60,
                  textAlign: "center",
                  padding: 6,
                  border: "1px solid #ccc",
                  borderRadius: 4,
                }}
              />
            </div>
            <div>
              <button
                onClick={() => handleAdd(p.id, p.name, p.price)}
                style={{
                  background: "#ff7043",
                  color: "#fff",
                  border: 0,
                  padding: "10px 12px",
                  borderRadius: 4,
                  width: "100%",
                  fontWeight: 600,
                }}
              >
                {p.price} USD
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductList;
