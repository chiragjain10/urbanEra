import React, { useState } from 'react';
import { uploadImage } from '../Common/CloudinaryService';
import Loader from '../Common/Loader';

const ExteriorsForm = ({ initialData, onSubmit, onCancel, isLoading }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    style: 'Modern',
    location: '',
    facing: '',
    keywords: '',
    exteriorImage: '',
    order: 0,
    isActive: true,
    ...initialData
  });
  const [imageFile, setImageFile] = useState(null);
  const [uploading, setUploading] = useState(false);

  const styleOptions = ["Modern", "Classic", "Villa", "Commercial"];
  const facingOptions = ["North", "East", "South", "West"];

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleImageChange = (e) => {
    if (e.target.files[0]) {
      setImageFile(e.target.files[0]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    let imageUrl = formData.exteriorImage;

    if (imageFile) {
      setUploading(true);
      try {
        imageUrl = await uploadImage(imageFile, "urban-era/exteriors");
      } catch (error) {
        alert("Image upload failed");
        setUploading(false);
        return;
      }
      setUploading(false);
    }

    // Process keywords into array if it's a string
    let keywords = formData.keywords;
    if (typeof keywords === 'string') {
      keywords = keywords.split(',').map(k => k.trim()).filter(Boolean);
    }

    onSubmit({ ...formData, exteriorImage: imageUrl, keywords });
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
          <label className="text-sm font-bold text-text uppercase tracking-wide">Style / Category</label>
          <select
            name="style"
            value={formData.style}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-border bg-background outline-none text-text focus:border-primary transition-all cursor-pointer appearance-none"
            required
          >
            {styleOptions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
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

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-sm font-bold text-text uppercase tracking-wide">Location / City</label>
          <input
            type="text"
            name="location"
            value={formData.location}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-border bg-background outline-none text-text focus:border-primary transition-all"
            placeholder="e.g., Indore"
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-bold text-text uppercase tracking-wide">Direction / Facing</label>
          <select
            name="facing"
            value={formData.facing}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-border bg-background outline-none text-text focus:border-primary transition-all cursor-pointer appearance-none"
          >
            <option value="">Select Direction</option>
            {facingOptions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
          </select>
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-bold text-text uppercase tracking-wide">Keywords (comma separated)</label>
        <input
          type="text"
          name="keywords"
          value={Array.isArray(formData.keywords) ? formData.keywords.join(', ') : formData.keywords}
          onChange={handleChange}
          className="w-full px-4 py-3 rounded-xl border border-border bg-background outline-none text-text focus:border-primary transition-all"
          placeholder="modern, villa, luxury"
        />
      </div>

      <div className="space-y-2">
        <label className="text-sm font-bold text-text uppercase tracking-wide">Exterior Image</label>
        <input
          type="file"
          onChange={handleImageChange}
          className="w-full px-4 py-2 rounded-xl border border-border bg-background text-text outline-none file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary/10 file:text-primary hover:file:bg-primary/20 transition-all"
          accept="image/*"
        />
        {formData.exteriorImage && (
          <img src={formData.exteriorImage} alt="Preview" className="w-full h-48 object-cover rounded-xl mt-2 border border-border shadow-sm" />
        )}
      </div>

      <div className="flex items-center gap-6">
        <div className="space-y-2">
          <label className="text-sm font-bold text-text uppercase tracking-wide">Display Order</label>
          <input
            type="number"
            name="order"
            value={formData.order}
            onChange={handleChange}
            className="w-24 px-4 py-3 rounded-xl border border-border bg-background outline-none text-text focus:border-primary transition-all"
          />
        </div>
        <label className="flex items-center gap-3 cursor-pointer mt-8 group">
          <input
            type="checkbox"
            name="isActive"
            checked={formData.isActive}
            onChange={handleChange}
            className="w-6 h-6 rounded-lg border-border text-primary bg-background transition-all"
          />
          <span className="text-sm font-bold text-text group-hover:text-primary transition-colors">Show on site</span>
        </label>
      </div>

      <div className="flex justify-end gap-3 pt-6 border-t border-border/50">
        <button
          type="button"
          onClick={onCancel}
          className="px-8 py-3 rounded-xl border border-border text-text font-bold hover:bg-surface transition-all active:scale-95"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={uploading || isLoading}
          className="px-8 py-3 rounded-xl bg-primary text-white font-bold hover:bg-primary/90 transition-all shadow-lg shadow-primary/20 disabled:opacity-50 active:scale-95 flex items-center gap-2"
        >
          {(uploading || isLoading) && <Loader size="sm" color="white" />}
          {initialData ? 'Update Exterior' : 'Add Exterior'}
        </button>
      </div>
    </form>
  );
};

export default ExteriorsForm;
