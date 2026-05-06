import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { collection, onSnapshot, doc, addDoc, updateDoc, deleteDoc, getDocs } from 'firebase/firestore';
import { db } from '../firebase';
import { defaultMenuCategories, defaultMenuItems } from '../utils/menuData';
import './Admin.css';

const Admin = () => {
  const navigate = useNavigate();
  const [itemsMap, setItemsMap] = useState({});
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMSG, setErrorMSG] = useState("");
  
  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  
  // Form State
  const [formData, setFormData] = useState({ name: '', price: '', desc: '', category: '' });

  useEffect(() => {
    // Listen for real-time updates from 'menuItems' collection
    const itemsUnsubscribe = onSnapshot(collection(db, 'menuItems'), 
      (snapshot) => {
        const newItemsMap = {};
        snapshot.docs.forEach(doc => {
          const item = doc.data();
          const cat = item.category || 'Uncategorized';
          if (!newItemsMap[cat]) {
            newItemsMap[cat] = [];
          }
          newItemsMap[cat].push({ id: doc.id, ...item });
        });
        
        setItemsMap(newItemsMap);
        setCategories(Object.keys(newItemsMap).sort());
        setLoading(false);
        setErrorMSG("");
      }, 
      (error) => {
        console.error("Firebase Error:", error);
        setErrorMSG("Failed to connect to Firebase. Please check if your Firestore Database is created and its rules are set to allow read/write.");
        setLoading(false);
      }
    );

    // Fallback: if Firebase hangs completely without throwing an error (e.g. adblocker)
    const timeoutId = setTimeout(() => {
      setLoading(false);
    }, 4000);

    return () => {
      itemsUnsubscribe();
      clearTimeout(timeoutId);
    };
  }, []);

  // One time initialization function to populate default data
  const initializeDatabase = async () => {
    setLoading(true);
    try {
      // Clear existing items to prevent duplicates if clicked twice
      const existingItemsSnap = await getDocs(collection(db, 'menuItems'));
      const deletePromises = existingItemsSnap.docs.map(docSnap => deleteDoc(docSnap.ref));
      await Promise.all(deletePromises);

      // Set Items
      const addPromises = [];
      Object.keys(defaultMenuItems).forEach(categoryId => {
        const catObj = defaultMenuCategories.find(c => c.id === categoryId);
        const categoryName = catObj ? catObj.label : categoryId;
        
        defaultMenuItems[categoryId].forEach(item => {
          addPromises.push(addDoc(collection(db, 'menuItems'), {
            category: categoryName,
            name: item.name,
            price: item.price,
            desc: item.desc,
            createdAt: new Date().toISOString()
          }));
        });
      });
      
      await Promise.all(addPromises);
      alert("Database initialized successfully!");
    } catch (error) {
      console.error("Error initializing database:", error);
      alert("Error initializing database! Please check Firestore rules.");
    } finally {
      setLoading(false);
    }
  };

  const handleOpenModal = (category = '', item = null) => {
    if (item) {
      setEditingItem(item);
      setFormData({ 
        name: item.name, 
        price: item.price ? String(item.price).replace('₹', '') : '', 
        desc: item.desc,
        category: item.category || 'Uncategorized' 
      });
    } else {
      setEditingItem(null);
      setFormData({ 
        name: '', 
        price: '', 
        desc: '',
        category: category 
      });
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingItem(null);
    setFormData({ name: '', price: '', desc: '', category: '' });
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSaveItem = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.price || !formData.category) return;

    try {
      if (editingItem) {
        // Update existing
        await updateDoc(doc(db, 'menuItems', editingItem.id), {
          name: formData.name,
          price: formData.price,
          desc: formData.desc,
          category: formData.category,
          updatedAt: new Date().toISOString()
        });
      } else {
        // Add new
        await addDoc(collection(db, 'menuItems'), {
          category: formData.category,
          name: formData.name,
          price: formData.price,
          desc: formData.desc,
          createdAt: new Date().toISOString()
        });
      }
      handleCloseModal();
    } catch (error) {
      console.error("Error saving item:", error);
      alert("Error saving item! Please verify Firestore rules.");
    }
  };

  const handleDeleteItem = async (id) => {
    if (window.confirm("Are you sure you want to delete this menu item?")) {
      try {
        await deleteDoc(doc(db, 'menuItems', id));
      } catch (error) {
        console.error("Error deleting item:", error);
        alert("Error deleting item.");
      }
    }
  };

  if (loading) {
    return <div className="admin-container"><div className="loading-spinner">Loading Admin Panel...</div></div>;
  }

  return (
    <div className="admin-container fade-in">
      <div className="admin-header">
        <h1 className="admin-title">Admin Dashboard</h1>
        <div className="admin-nav">
          <button className="btn btn-outline" onClick={() => navigate('/')}>View Live Site</button>
        </div>
      </div>

      {errorMSG && (
         <div className="init-db-warning" style={{borderColor: 'red', background: 'rgba(255,0,0,0.1)'}}>
            <p style={{color: '#f87171'}}>{errorMSG}</p>
         </div>
      )}

      {categories.length === 0 && !errorMSG && (
        <div className="init-db-warning">
          <p>The menu appears to be empty.</p>
          <button className="btn btn-primary" onClick={initializeDatabase} style={{marginRight: '1rem'}}>
            Initialize Default Menu Data
          </button>
          <button className="btn btn-outline" onClick={() => handleOpenModal('')}>
            + Add First Custom Item
          </button>
        </div>
      )}
      
      {categories.length > 0 && !errorMSG && (
        <div style={{marginBottom: '2rem'}}>
           <button className="btn btn-primary" onClick={() => handleOpenModal()} style={{width: '100%', padding: '1rem', fontSize: '1.1rem'}}>
              + Add New Menu Item
           </button>
        </div>
      )}

      {categories.map(category => (
        <div key={category} className="admin-category">
          <div className="category-header">
            <h3>{category}</h3>
            <button className="btn btn-outline" onClick={() => handleOpenModal(category)}>
              + Add to {category}
            </button>
          </div>

          <div className="admin-items-grid">
            {(itemsMap[category] || []).map(item => (
              <div key={item.id} className="admin-item-card">
                <div className="item-info">
                  <h4>{item.name}</h4>
                  <div className="price">{String(item.price).startsWith('₹') ? item.price : `₹${item.price}`}</div>
                  <div className="desc">{item.desc}</div>
                </div>
                <div className="item-actions">
                  <button className="btn-edit" onClick={() => handleOpenModal(category, item)}>Edit</button>
                  <button className="btn-delete" onClick={() => handleDeleteItem(item.id)}>Delete</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}

      {/* Item Modal (Add/Edit) */}
      {isModalOpen && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <h3>{editingItem ? 'Edit Menu Item' : 'Add New Menu Item'}</h3>
            <form onSubmit={handleSaveItem} className="admin-form">
              <div className="form-group">
                <label>Category</label>
                <select 
                  name="category" 
                  className="admin-input" 
                  value={categories.includes(formData.category) || ['Veg Main course', 'Non Veg Main course', 'Chinese'].includes(formData.category) ? formData.category : (formData.category ? 'Other' : '')} 
                  onChange={(e) => {
                    if (e.target.value !== 'Other') {
                      handleInputChange(e);
                    } else {
                      setFormData({ ...formData, category: '' }); // Clear it so they can type
                    }
                  }} 
                  required
                >
                  <option value="" disabled>Select a category</option>
                  <option value="Veg Main course">Veg Main course</option>
                  <option value="Non Veg Main course">Non Veg Main course</option>
                  <option value="Chinese">Chinese</option>
                  {/* Add any other categories that exist in DB but aren't in the default list */}
                  {categories.filter(c => !['Veg Main course', 'Non Veg Main course', 'Chinese'].includes(c)).map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                  <option value="Other">Other (Add New)</option>
                </select>
                
                {/* Show custom text input ONLY if they select "Other" or if the current category is not in the dropdown list */}
                {(!['Veg Main course', 'Non Veg Main course', 'Chinese', ...categories, ''].includes(formData.category)) && (
                  <input 
                    type="text" 
                    name="category" 
                    className="admin-input" 
                    style={{marginTop: '0.5rem'}}
                    value={formData.category} 
                    onChange={handleInputChange} 
                    required 
                    placeholder="Type new category name..."
                  />
                )}
              </div>
              <div className="form-group">
                <label>Dish Name</label>
                <input 
                  type="text" 
                  name="name" 
                  className="admin-input" 
                  value={formData.name} 
                  onChange={handleInputChange} 
                  required 
                  placeholder="e.g. Masala Dosa"
                />
              </div>
              <div className="form-group">
                <label>Price (₹)</label>
                <input 
                  type="number" 
                  name="price" 
                  className="admin-input" 
                  value={formData.price} 
                  onChange={handleInputChange} 
                  required 
                  min="0"
                  step="0.01"
                  placeholder="e.g. 109.50"
                />
              </div>
              <div className="form-group">
                <label>Description (Optional)</label>
                <textarea 
                  name="desc" 
                  className="admin-input" 
                  value={formData.desc} 
                  onChange={handleInputChange} 
                  rows={3} 
                  placeholder="Short description of the dish..."
                ></textarea>
              </div>
              
              <div className="item-actions" style={{ marginTop: '1rem', justifyContent: 'flex-end' }}>
                <button type="button" className="btn-cancel" onClick={handleCloseModal}>Cancel</button>
                <button type="submit" className="btn-save">{editingItem ? 'Save Changes' : 'Add Item'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Admin;
