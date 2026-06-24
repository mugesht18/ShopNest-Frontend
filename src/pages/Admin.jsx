import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import {
getAllProducts,
addProduct,
deleteProduct,
updateProduct
} from "../services/adminService";

import "../styles/admin.css";

function Admin() {

const [products, setProducts] = useState([]);
const [editId, setEditId] = useState(null);

const [form, setForm] = useState({
name: "",
description: "",
price: "",
stock: "",
category: "",
imageUrl: ""
});

useEffect(() => {
loadProducts();
}, []);

const loadProducts = async () => {


try {

  const response = await getAllProducts();

  setProducts(response.data);

} catch (error) {

  console.log(error);
}


};

const handleChange = (e) => {


setForm({
  ...form,
  [e.target.name]: e.target.value
});


};

const handleAddProduct = async (e) => {


e.preventDefault();

try {

  if (editId) {

    await updateProduct(editId, form);

    alert("Product Updated");

    setEditId(null);

  } else {

    await addProduct(form);

    alert("Product Added");
  }

  setForm({
    name: "",
    description: "",
    price: "",
    stock: "",
    category: "",
    imageUrl: ""
  });

  loadProducts();

} catch (error) {

  console.log(error);

  alert("Operation Failed");
}


};

const handleDelete = async (id) => {


try {

  await deleteProduct(id);

  alert("Product Deleted");

  loadProducts();

} catch (error) {

  console.log(error);
}

};

const handleEdit = (product) => {

setEditId(product.id);

setForm({
  name: product.name,
  description: product.description,
  price: product.price,
  stock: product.stock,
  category: product.category,
  imageUrl: product.imageUrl
});

window.scrollTo({
  top: 0,
  behavior: "smooth"
});


};

return (
<> <Navbar />


  <div className="admin-container">

    <h1 className="admin-title">
      Admin Dashboard
    </h1>

    <form
      className="admin-form"
      onSubmit={handleAddProduct}
    >

      <input
        type="text"
        name="name"
        placeholder="Product Name"
        value={form.name}
        onChange={handleChange}
        required
      />

      <input
        type="text"
        name="description"
        placeholder="Description"
        value={form.description}
        onChange={handleChange}
        required
      />

      <input
        type="number"
        name="price"
        placeholder="Price"
        value={form.price}
        onChange={handleChange}
        required
      />

      <input
        type="number"
        name="stock"
        placeholder="Stock"
        value={form.stock}
        onChange={handleChange}
        required
      />

      <input
        type="text"
        name="category"
        placeholder="Category"
        value={form.category}
        onChange={handleChange}
        required
      />

      <input
        type="text"
        name="imageUrl"
        placeholder="Image URL"
        value={form.imageUrl}
        onChange={handleChange}
      />

      <button type="submit">

        {editId
          ? "Update Product"
          : "Add Product"}

      </button>

    </form>

    <h2 className="product-heading">
      All Products
    </h2>

    <div className="admin-products-grid">

      {products.map((product) => (

        <div
          className="admin-product-card"
          key={product.id}
        >

          <img
            src={product.imageUrl}
            alt={product.name}
          />

          <h3>{product.name}</h3>

          <p>₹ {product.price}</p>

          <p>Stock: {product.stock}</p>

          <p>{product.category}</p>

          <div className="admin-actions">

            <button
              onClick={() =>
                handleEdit(product)
              }
            >
              Edit
            </button>

            <button
              onClick={() =>
                handleDelete(product.id)
              }
            >
              Delete
            </button>

          </div>

        </div>

      ))}

    </div>

  </div>

  <Footer />
</>


);
}

export default Admin;
