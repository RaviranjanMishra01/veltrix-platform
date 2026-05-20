import React from "react";
import { uploadProduct } from "../APIS/authApi";
import "./UploadProduct.css";

function UploadProductForm() {
  const [userName, setUserName] = React.useState("");
  const [description, setDescription] = React.useState("");
  const [price, setPrice] = React.useState("");
  const [category, setCategory] = React.useState("");
  const [loading, setLoading] = React.useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!userName || !description || !price || !category) {
      return alert("All fields are required");
    }

    const data = {
      name: userName,
      description,
      price,
      category,
    };

    try {
      const response = await uploadProduct(data);

      alert(response.message || "Product uploaded successfully");

      // Reset states
      setUserName("");
      setDescription("");
      setPrice("");
      setCategory("");
    } catch (err) {
      console.error("Upload error:", err);
      alert("Failed to upload product. Please try again.");
    }
  };

  return (
    <div className="upload-card">
      <h3>Upload Product</h3>

      <form className="upload-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Product Name</label>

          <input
            type="text"
            id="name"
            name="name"
            placeholder="Enter product name"
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label htmlFor="description">Description</label>

          <textarea
            id="description"
            name="description"
            placeholder="Enter product description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          ></textarea>
        </div>

        <div className="form-group">
          <label htmlFor="price">Price</label>

          <input
            type="number"
            id="price"
            name="price"
            placeholder="Enter price"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label htmlFor="category">Category</label>

          <input
            type="text"
            id="category"
            name="category"
            placeholder="Enter category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          />
        </div>

        <button disabled={loading}>
          {loading ? "Uploading..." : "Upload Product"}
        </button>
      </form>
    </div>
  );
}

export default UploadProductForm;
