import React, { useState } from 'react';
import { uploadImage } from '../Common/CloudinaryService';
import Loader from '../Common/Loader';
import { FiPlus } from 'react-icons/fi';

const InteriorDesignsForm = ({ initialData, onSubmit, onCancel, isLoading }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    mainImage: '',
    childImages: [],
    order: 0,
    isActive: true,
    ...initialData
  });
  const [mainImageFile, setMainImageFile] = useState(null);
  const [childImageFiles, setChildImageFiles] = useState([null, null, null]);
  const [newCategory, setNewCategory] = useState("");
  const [categories, setCategories] = useState([
    "Bedroom", "Living Room", "Kids Bedroom", "Outdoor Space", "Bathroom",
    "Pooja Room", "Stair Area", "Office", "Kitchen", "Modular Kitchen",
    "Barbershop", "Cloth Store", "Restaurant", "Car showroom", "Bar", "Cafe"
  ]);
  const [uploading, setUploading] = useState(false);

  const handleAddCategory = () => {
    if (newCategory.trim() !== "" && !categories.includes(newCategory)) {
      setCategories([...categories, newCategory]);
      setFormData(prev => ({ ...prev, category: newCategory }));
      setNewCategory("");
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleChildImageChange = (e, index) => {
    if (e.target.files[0]) {
      const newFiles = [...childImageFiles];
      newFiles[index] = e.target.files[0];
      setChildImageFiles(newFiles);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setUploading(true);
    
    try {
      let mainImageUrl = formData.mainImage;
      if (mainImageFile) {
        mainImageUrl = await uploadImage(mainImageFile, "urban-era/interiors");
      }

      const updatedChildImages = [...(formData.childImages || [])];
      for (let i = 0; i < childImageFiles.length; i++) {
        if (childImageFiles[i]) {
          const url = await uploadImage(childImageFiles[i], "urban-era/interiors/details");
          updatedChildImages[i] = url;
        }
      }

      onSubmit({ 
        ...formData, 
        mainImage: mainImageUrl, 
        childImages: updatedChildImages.filter(Boolean),
        schemaVersion: 2 // Keep consistency with current code
      });
    } catch (error) {
      alert("Image upload failed");
    } finally {
      setUploading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-sm font-bold text-text uppercase tracking-wide">Title</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-border bg-background outline-none text-text focus:border-primary transition-all"
            required
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-bold text-text uppercase tracking-wide">Category</label>
          <div className="flex gap-2">
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="flex-1 px-4 py-3 rounded-xl border border-border bg-background outline-none text-text focus:border-primary transition-all cursor-pointer appearance-none"
              required
            >
              <option value="">Select Category</option>
              {categories.map(opt => <option key={opt} value={opt}>{opt}</option>)}
            </select>
          </div>
        </div>
      </div>

      <div className="flex gap-2">
        <input
          type="text"
          placeholder="Add custom category"
          value={newCategory}
          onChange={(e) => setNewCategory(e.target.value)}
          className="flex-1 px-4 py-3 rounded-xl border border-border bg-background outline-none text-text focus:border-primary transition-all text-sm"
        />
        <button 
          type="button" 
          onClick={handleAddCategory}
          className="px-6 py-3 bg-surface hover:bg-primary/10 border border-border text-text hover:text-primary rounded-xl text-sm font-bold transition-all active:scale-95"
        >
          Add
        </button>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-bold text-text uppercase tracking-wide">Description</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          rows="3"
          className="w-full px-4 py-3 rounded-xl border border-border bg-background outline-none text-text focus:border-primary transition-all"
        />
      </div>

      <div className="space-y-6">
        <div className="space-y-2">
          <label className="text-sm font-bold text-text uppercase tracking-wide">Main Image</label>
          <input type="file" onChange={(e) => setMainImageFile(e.target.files[0])} className="w-full text-xs text-text file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary/10 file:text-primary hover:file:bg-primary/20 transition-all" accept="image/*" />
          {formData.mainImage && <img src={formData.mainImage} alt="Main" className="w-full h-48 object-cover rounded-xl border border-border mt-2 shadow-sm" />}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[0, 1, 2].map(index => (
            <div key={index} className="space-y-2">
              <label className="text-sm font-bold text-text uppercase tracking-wide">Child Image {index + 1}</label>
              <input type="file" onChange={(e) => handleChildImageChange(e, index)} className="w-full text-xs text-text file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary/10 file:text-primary hover:file:bg-primary/20 transition-all" accept="image/*" />
              {formData.childImages?.[index] && <img src={formData.childImages[index]} alt={`Child ${index + 1}`} className="w-full h-24 object-cover rounded-xl border border-border mt-2 shadow-sm" />}
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="space-y-2">
          <label className="text-sm font-bold text-text uppercase tracking-wide">Display Order</label>
          <input type="number" name="order" value={formData.order} onChange={handleChange} className="w-24 px-4 py-3 rounded-xl border border-border bg-background outline-none text-text focus:border-primary transition-all" />
        </div>
        <label className="flex items-center gap-3 cursor-pointer mt-8 group">
          <input type="checkbox" name="isActive" checked={formData.isActive} onChange={handleChange} className="w-6 h-6 rounded-lg border-border text-primary bg-background transition-all" />
          <span className="text-sm font-bold text-text group-hover:text-primary transition-colors">Show on site</span>
        </label>
      </div>

      <div className="flex justify-end gap-3 pt-6 border-t border-border/50">
        <button type="button" onClick={onCancel} className="px-8 py-3 rounded-xl border border-border text-text font-bold hover:bg-surface transition-all active:scale-95">Cancel</button>
        <button type="submit" disabled={uploading || isLoading} className="px-8 py-3 rounded-xl bg-primary text-white font-bold hover:bg-primary/90 transition-all shadow-lg shadow-primary/20 disabled:opacity-50 active:scale-95 flex items-center gap-2">
          {(uploading || isLoading) && <Loader size="sm" color="white" />}
          {initialData ? 'Update Interior' : 'Add Interior'}
        </button>
      </div>
    </form>
  );
};

export default InteriorDesignsForm;
