import React, { useState } from 'react';
import { uploadImage } from '../Common/CloudinaryService';
import Loader from '../Common/Loader';

const FloorPlansForm = ({ initialData, onSubmit, onCancel, isLoading }) => {
  const [formData, setFormData] = useState({
    title: '',
    planType: '',
    description: '',
    width: '',
    length: '',
    area: '',
    bedrooms: '',
    bathrooms: '',
    exteriorImage: '',
    planImage: '',
    mapImage: '',
    order: 0,
    isActive: true,
    ...initialData
  });
  const [files, setFiles] = useState({});
  const [uploading, setUploading] = useState(false);

  const planTypeOptions = ["1 BHK", "2 BHK", "3 BHK", "Duplex", "Commercial"];

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleFileChange = (e, field) => {
    if (e.target.files[0]) {
      setFiles(prev => ({ ...prev, [field]: e.target.files[0] }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setUploading(true);
    
    try {
      const updatedData = { ...formData };
      
      // Upload all new files
      for (const field of ['exteriorImage', 'planImage', 'mapImage']) {
        if (files[field]) {
          updatedData[field] = await uploadImage(files[field], "urban-era/floor-plans");
        }
      }
      
      onSubmit(updatedData);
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
          <label className="text-sm font-bold text-text uppercase tracking-wide">Plan Type</label>
          <select
            name="planType"
            value={formData.planType}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-border bg-background outline-none text-text focus:border-primary transition-all appearance-none cursor-pointer"
            required
          >
            <option value="">Select Plan Type</option>
            {planTypeOptions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
          </select>
        </div>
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

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="space-y-2">
          <label className="text-sm font-bold text-text uppercase tracking-wide">Width (ft)</label>
          <input type="number" name="width" value={formData.width} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-border bg-background outline-none text-text focus:border-primary transition-all" />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-bold text-text uppercase tracking-wide">Length (ft)</label>
          <input type="number" name="length" value={formData.length} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-border bg-background outline-none text-text focus:border-primary transition-all" />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-bold text-text uppercase tracking-wide">Bedrooms</label>
          <input type="number" name="bedrooms" value={formData.bedrooms} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-border bg-background outline-none text-text focus:border-primary transition-all" />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-bold text-text uppercase tracking-wide">Bathrooms</label>
          <input type="number" name="bathrooms" value={formData.bathrooms} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-border bg-background outline-none text-text focus:border-primary transition-all" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {['exteriorImage', 'planImage', 'mapImage'].map(field => (
          <div key={field} className="space-y-2">
            <label className="text-sm font-bold text-text uppercase tracking-wide">{field.replace('Image', ' Image')}</label>
            <input type="file" onChange={(e) => handleFileChange(e, field)} className="w-full text-xs text-text file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary/10 file:text-primary hover:file:bg-primary/20 transition-all" accept="image/*" />
            {formData[field] && <img src={formData[field]} alt="Preview" className="w-full h-32 object-cover rounded-xl border border-border mt-2 shadow-sm" />}
          </div>
        ))}
      </div>

      <div className="flex items-center gap-6">
        <div className="space-y-2">
          <label className="text-sm font-bold text-text uppercase tracking-wide">Display Order</label>
          <input type="number" name="order" value={formData.order} onChange={handleChange} className="w-24 px-4 py-3 rounded-xl border border-border bg-background outline-none text-text focus:border-primary transition-all" />
        </div>
        <label className="flex items-center gap-3 cursor-pointer mt-8 group">
          <input type="checkbox" name="isActive" checked={formData.isActive} onChange={handleChange} className="w-6 h-6 rounded-lg border-border text-primary bg-background transition-all" />
          <span className="text-sm font-bold text-text group-hover:text-primary transition-colors">Active Status</span>
        </label>
      </div>

      <div className="flex justify-end gap-3 pt-6 border-t border-border/50">
        <button type="button" onClick={onCancel} className="px-8 py-3 rounded-xl border border-border text-text font-bold hover:bg-surface transition-all active:scale-95">Cancel</button>
        <button type="submit" disabled={uploading || isLoading} className="px-8 py-3 rounded-xl bg-primary text-white font-bold hover:bg-primary/90 transition-all shadow-lg shadow-primary/20 disabled:opacity-50 active:scale-95 flex items-center gap-2">
          {(uploading || isLoading) && <Loader size="sm" color="white" />}
          {initialData ? 'Update Plan' : 'Add Plan'}
        </button>
      </div>
    </form>
  );
};

export default FloorPlansForm;
