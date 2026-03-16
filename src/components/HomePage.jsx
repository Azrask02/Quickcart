import { useState } from "react";

const products = [
  { id: 1, name: "Laptop", category: "Electronics", price: 800 },
  { id: 2, name: "Headphones", category: "Electronics", price: 100 },
  { id: 3, name: "Shoes", category: "Fashion", price: 50 }
];

function HomePage() {

  const [search, setSearch] = useState("");

  const filtered = products.filter(product =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>

      <input
        type="text"
        placeholder="Search products..."
        onChange={(e) => setSearch(e.target.value)}
      />

      {filtered.map(product => (
        <div key={product.id}>
          {product.name} - ${product.price}
        </div>
      ))}

    </div>
  );
}

export default HomePage;