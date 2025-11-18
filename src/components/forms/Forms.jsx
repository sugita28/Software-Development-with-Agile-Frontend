import { useState } from "react";
import axios from "axios";
import styles from "./Forms.module.css";

const ItemsForm = () => {
  const [formData, setFormData] = useState({
    item_code: "",
    name: "",
    qty: "",
    description: "",
    sub_total: "",
    total: "",
  });
  const [image, setImage] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleFileChange = (e) => {
    setImage(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();

    // Append all text fields
    Object.entries(formData).forEach(([key, value]) => {
      data.append(key, value);
    });

    // Append image file
    if (image) data.append("image", image);

    try {
      // ⚠️ Do NOT manually set Content-Type for FormData.
      // Browser will automatically set proper boundary for multipart/form-data.
      const response = await fetch("http://127.0.0.1:8000/items/items/", {
        method: "POST",
        body: data,
      });

      if (response.ok) {
        alert("Item added successfully!");
        setFormData({
          item_code: "",
          name: "",
          qty: "",
          description: "",
          sub_total: "",
          total: "",
        });
        setImage(null);
      } else {
        console.error("Failed to upload item:", response.statusText);
      }
    } catch (error) {
      console.error("Error:", error);
    }
  };

  return (
    <>
      <form className={styles.formdiv} onSubmit={handleSubmit}>
        <h1>Add Items</h1>

        <label htmlFor="item-code">Item Code</label>
        <input
          onChange={handleChange}
          value={formData.item_code}
          type="text"
          id="item-code"
          name="item_code"
          required
        />

        <label htmlFor="name">Name</label>
        <input
          onChange={handleChange}
          value={formData.name}
          type="text"
          id="name"
          name="name"
          required
        />

        <label htmlFor="description">Description</label>
        <input
          onChange={handleChange}
          value={formData.description}
          type="text"
          id="description"
          name="description"
          required
        />

        <label htmlFor="quantity">Qty</label>
        <input
          onChange={handleChange}
          value={formData.qty}
          type="number"
          id="quantity"
          name="qty"
          min="1"
          step="1"
        />

        <label htmlFor="sub_total">Sub Total</label>
        <input
          onChange={handleChange}
          value={formData.sub_total}
          type="number"
          id="sub_total"
          name="sub_total"
          step="0.01"
        />

        <label htmlFor="total">Total Amount</label>
        <input
          onChange={handleChange}
          value={formData.total}
          type="number"
          id="total"
          name="total"
          step="0.01"
        />

        <label htmlFor="image">Image</label>
        <input
          onChange={handleFileChange}
          type="file"
          accept="image/*"
          id="image"
          name="image"
        />

        <button type="submit">Submit</button>
      </form>
    </>
  );
};

export default ItemsForm;
