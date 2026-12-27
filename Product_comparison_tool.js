
import React, { useState } from "react";

const products = [
  { id: 1, name: "Laptop", price: 55000, rating: 4.5 },
  { id: 2, name: "Smartphone", price: 22000, rating: 4.2 },
  { id: 3, name: "Tablet", price: 18000, rating: 4.0 },
  { id: 4, name: "Headphones", price: 2500, rating: 4.7 }
];

function ProductCompare() {
  const [selected, setSelected] = useState([]);

  const toggle = (id) => {
    setSelected(prev =>
      prev.includes(id)
        ? prev.filter(item => item !== id)
        : prev.length < 3 ? [...prev, id] : prev
    );
  };

  const comparison = products.filter(p =>
    selected.includes(p.id)
  );

  return (
    <div>
      <h2>Product Comparison</h2>

      {products.map(product => (
        <label key={product.id} style={{ display: "block" }}>
          <input
            type="checkbox"
            checked={selected.includes(product.id)}
            onChange={() => toggle(product.id)}
          />
          {product.name} - ₹{product.price}
        </label>
      ))}

      <h3>Comparison Results</h3>

      {comparison.map(p => (
        <div key={p.id}>
          <h4>{p.name}</h4>
          <p>Price: ₹{p.price}</p>
          <p>Rating: {p.rating}/5</p>
        </div>
      ))}

      <p>Selected: {selected.length}/3</p>
    </div>
  );
}

export default ProductCompare;
