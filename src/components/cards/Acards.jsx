import React, { useState, useEffect } from 'react'
import styles from './Cards.module.css'


const Acards = () => {

 const [data, setData] = useState([]);
   const [editItem, setEditItem] = useState(null);
   const [items, setItems] = useState(false);
 
   // Editable fields
   const [name, setName] = useState('');
   const [description, setDescription] = useState('');
   const [qty, setQty] = useState('');
   const [image, setImage] = useState(null);
 
   const fetchData = async () => {
     try {
       const response = await fetch('http://127.0.0.1:8000/items/home_items/');
       const json = await response.json();
       setData(json);
     } catch (error) {
       console.error('Error fetching data:', error);
     }
   };
 
   useEffect(() => {
     fetchData();
   }, []);
 
   const handleEditClick = (item) => {
     setEditItem(item);
     setName(item.name);
     setDescription(item.description);
     setQty(item.qty);
   };
 
   const handleFileChange = (e) => {
     setImage(e.target.files[0]);
   };
 
   const handleClose = () => {
     setEditItem(null);
     setName('');
     setDescription('');
     setQty('');
     setImage(null);
   };
 
   const handleSubmit = async (e) => {
     e.preventDefault();
     const formData = new FormData();
     formData.append('name', name);
     formData.append('description', description);
     formData.append('qty', qty);
     if (image) formData.append('image', image);
 
     try {
       const response = await fetch(`http://127.0.0.1:8000/items/home_items/${editItem.id}/`, {
         method: 'PUT',
         body: formData,
       });
       if (response.ok) {
         handleClose();
         fetchData();
       }
     } catch (error) {
       console.error('Error updating item:', error);
     }
   };
 
   const handleDelete = async (id) => {
     try {
       const response = await fetch(`http://127.0.0.1:8000/items/home_items/${id}/`, {
         method: 'DELETE',
       });
       if (response.ok) {
         fetchData();
       }
     } catch (error) {
       console.error('Error deleting item:', error);
     }
   };
 
   return (
     <>
       <div className={styles.container}>
         {data.map((item) => (
           <div key={item.id} className={styles.card}>
             <img src={item.image} alt="item" />
             <h2>{item.name}</h2>
             <p>{item.description}</p>
             <p><b>{item.qty}</b></p>
             <a href="#">{items ? 'Items' : 'Product'}</a>
             <div className={styles.btns}>
             <button onClick={() => handleEditClick(item)}>Edit</button>
             <button onClick={() => handleDelete(item.id)}>Delete</button>
             </div>
           </div>
         ))}
       </div>
 
       {editItem && (
         <div className={styles.newdiv2}>
           <form onSubmit={handleSubmit} className={styles.editForm} encType="multipart/form-data">
             <h3>Edit Item</h3>
             <label>
               Name:
               <input type="text" value={name} onChange={(e) => setName(e.target.value)} required />
             </label>
             <label>
               Description:
               <input type="text" value={description} onChange={(e) => setDescription(e.target.value)} required />
             </label>
             <label>
               Quantity:
               <input type="number" value={qty} onChange={(e) => setQty(e.target.value)} required />
             </label>
             <label>
               Image:
               <input type="file" onChange={handleFileChange} />
             </label>
             <div className={styles.buttonGroup}>
               <button type="submit">Save</button>
               <button type="button" onClick={handleClose}>Cancel</button>
             </div>
           </form>
         </div>
       )}
     </>
   );
 };
 
 export default Acards