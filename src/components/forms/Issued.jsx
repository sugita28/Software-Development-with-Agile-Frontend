import { useState } from 'react';
import styles from './Issued.module.css'
const Issued= () => {
const [formData, setFormData] = useState({
  item_code: '',
  name:'',
  qty:'',
  description:'',
  sub_total:'',
  total:'',
})
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };
  const handleSubmit=async (e) => {
    e.preventDefault();
    


    try{
      const response = await fetch('http://127.0.0.1:8000/items/home_items/',{
      method: "POST",
      headers: { "Content-Type": "application/json"},
      body: JSON.stringify(formData),
    });
    if (response.ok){
      alert("Items added successfully")
      setFormData({
      item_code: '',
      name:'',
      qty:'',
      description:'',
      sub_total:'',
      total:'',
      });
    }

    }
    catch (error){
    console.error('Error:', error);
    }
  }
  return (
    <>
  <form className={styles.formdiv} onSubmit={handleSubmit}>
    <h1>Issued Items</h1>

    <label htmlFor="item-code">Item</label>
    <input 
    onChange={handleChange}
    value={formData.item_code} 
    type="text" id="item-code" name="item_code" required />
  
    <label htmlFor="name">Name</label>
    <input 
    onChange={handleChange}
    value={formData.name} 
    type="text" id="name" name="name" required />
  
    <label htmlFor="description">Description</label>
    <input 
    onChange={handleChange}
    value={formData.description}
     type="text" id="description" name="description" required />
  
    <label htmlFor="quantity">Qty</label>
    <input 
    onChange={handleChange}
    value={formData.qty}
     type="number" id="quantity" name="qty" min="1" step="1" />
  
      <label htmlFor="sub-total">Sub Total</label>
      <input onChange={handleChange}
      value={formData.sub_total} 
      type="number" id="sub-total" name="sub_total" step="0.01" />
  
      <label htmlFor="total">Total Amount</label>
      <input
      onChange={handleChange}
    value={formData.total} 
     type="number" id="total" name="total" step="0.01" />
  <button type="submit">Submit</button>
  </form>
    </>
  )
}
export default Issued;