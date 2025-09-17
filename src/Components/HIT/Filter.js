import React, { useEffect, useState } from "react";
import axios from "axios";

const Filter = () => {
  const [products, setProducts] = useState([]); // All products from all users
  const [search, setSearch] = useState("");     // Search input

  // Fetch and flatten product data from all carts
  useEffect(() => {
    axios("http://localhost:4000/carts")
      .then((res) => {

        // Flatten products across all users, include userId if needed
        const allProducts = res.data.flatMap((user) =>
          user.products.map((product) => ({
            ...product,
            userId: user.id,
            userName: user.name || "Unknown"
          }))
        );
        
        setProducts(allProducts);
      })
      .catch((err) => console.error(err));
  }, []);

  // Filtered products based on search input
  const filteredProducts = products.filter((product) => {
    const value = search.toLowerCase();
    return (
      product.id.toString().includes(value) ||
      product.title?.toLowerCase().includes(value) ||
      product.price?.toString().includes(value) ||
      product.quantity?.toString().includes(value) ||
      product.total?.toString().includes(value) ||
      product.discountPercentage?.toString().includes(value) ||
      product.discountPrice?.toString().includes(value) ||
      product.thumbnail?.toLowerCase().includes(value)
    );
  });

  return (
    <div style={{ padding: "20px" }}>
      <h2>Product Table (Searchable)</h2>

      {/* Search Bar */}
      <input
        type="text"
        placeholder="Search product fields..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ marginBottom: "10px", padding: "6px", width: "300px" }}
      />

      {/* Product Table */}
      <table border="1" cellPadding="8" cellSpacing="0">
        <thead>
          <tr>
            <th>Product ID</th>
            <th>Title</th>
            <th>Price</th>
            <th>Quantity</th>
            <th>Total</th>
            <th>discountPercentage</th>
            <th>discountedPrice</th>
            <th>Thumbnail</th>
          </tr>
        </thead>
        <tbody>
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product, index) => (
              <tr key={index}>
                <td>{product.id}</td>
                <td>{product.title}</td>
                <td>${product.price}</td>
                <td>{product.quantity}</td>
                <td>${product.total}</td>
                <td>{product.discountPercentage}%</td>
                <td>${product.discountedPrice}</td>
                <td>
                  <img
                    src={product.thumbnail}
                    alt={product.title}
                    width="50"
                    height="50"
                  />
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="8" style={{ textAlign: "center" }}>
                No matching products found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Filter;
