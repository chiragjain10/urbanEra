import React, { useState } from 'react';
import { uploadImage } from '../Common/CloudinaryService';
import Loader from '../Common/Loader';

const ProjectsForm = ({ initialData, onSubmit, onCancel, isLoading }) => {
  const [formData, setFormData] = useState({
    name: '',
    location: '',
    description: '',
    year: '',
    projectImage: '',
    firstFloorImage: '',
    groundFloorImage: '',
    additionalImage: '',
    order: 0,
    isActive: true,
    ...initialData
  });
  const [files, setFiles] = useState({});
  const [uploading, setUploading] = useState(false);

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
      const imageFields = ['projectImage', 'firstFloorImage', 'groundFloorImage', 'additionalImage'];
      
      for (const field of imageFields) {
        if (files[field]) {
          updatedData[field] = await uploadImage(files[field], "urban-era/projects");
        }
      }
      
      // Map projectImage to imageUrl for compatibility with some older views if needed
      if (updatedData.projectImage) {
        updatedData.imageUrl = updatedData.projectImage;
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
          <label className="text-sm font-bold text-text uppercase tracking-wide">Project Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-border bg-background outline-none text-text focus:border-primary transition-all"
            required
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-bold text-text uppercase tracking-wide">Location</label>
          <input
            type="text"
            name="location"
            value={formData.location}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-border bg-background outline-none text-text focus:border-primary transition-all"
            placeholder="e.g., Mumbai, Maharashtra"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
        <div className="space-y-2">
          <label className="text-sm font-bold text-text uppercase tracking-wide">Completion Year/Date</label>
          <input
            type="text"
            name="year"
            value={formData.year}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-border bg-background outline-none text-text focus:border-primary transition-all"
            placeholder="e.g., 2024"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {['projectImage', 'firstFloorImage', 'groundFloorImage', 'additionalImage'].map(field => (
          <div key={field} className="space-y-2">
            <label className="text-sm font-bold text-text uppercase tracking-[0.05em] text-[10px]">{field.replace(/([A-Z])/g, ' $1')}</label>
            <input type="file" onChange={(e) => handleFileChange(e, field)} className="w-full text-[10px] text-text file:mr-2 file:py-1 file:px-2 file:rounded-full file:border-0 file:text-[10px] file:font-bold file:bg-primary/10 file:text-primary transition-all" accept="image/*" />
            {formData[field] && <img src={formData[field]} alt="Preview" className="w-full h-24 object-cover rounded-xl border border-border mt-2 shadow-sm" />}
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
          {initialData ? 'Update Project' : 'Add Project'}
        </button>
      </div>
    </form>
  );
};

export default ProjectsForm;
