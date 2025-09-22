import React from "react";
import ProductList from "./views/components/ProductList";
import Cart from "./views/components/Cart";
import "./index.css";

const App: React.FC = () => {
  return (
    <div style={{ padding: 20 }}>
      <h1 style={{ textAlign: "left", fontSize: 44, marginTop: 0 }}>
        Shopping Cart
      </h1>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
        <ProductList />
        <Cart />
      </div>
    </div>
  );
};

export default App;
