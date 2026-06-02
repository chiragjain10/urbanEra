import React, { useState, useEffect } from 'react';
import { uploadImage } from '../Common/CloudinaryService';
import Loader from '../Common/Loader';

const TeamMembersForm = ({ initialData, onSubmit, onCancel, isLoading }) => {
  const [formData, setFormData] = useState({
    name: '',
    role: '',
    image: '',
    bio: '',
    socialLinks: {
      linkedin: '',
      twitter: '',
      instagram: ''
    },
    order: 0,
    isActive: true,
    ...initialData
  });
  const [imageFile, setImageFile] = useState(null);
  const [uploading, setUploading] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (name.includes('.')) {
      const [parent, child] = name.split('.');
      setFormData(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]: value
        }
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: type === 'checkbox' ? checked : value
      }));
    }
  };

  const handleImageChange = (e) => {
    if (e.target.files[0]) {
      setImageFile(e.target.files[0]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    let imageUrl = formData.image;

    if (imageFile) {
      setUploading(true);
      try {
        imageUrl = await uploadImage(imageFile, "urban-era/team");
      } catch (error) {
        alert("Image upload failed");
        setUploading(false);
        return;
      }
      setUploading(false);
    }

    onSubmit({ ...formData, image: imageUrl });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-sm font-bold text-text uppercase tracking-wide">Full Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:ring-4 focus:ring-primary/10 focus:border-primary outline-none text-text transition-all"
            required
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-bold text-text uppercase tracking-wide">Role / Position</label>
          <input
            type="text"
            name="role"
            value={formData.role}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:ring-4 focus:ring-primary/10 focus:border-primary outline-none text-text transition-all"
            required
          />
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-bold text-text uppercase tracking-wide">Profile Image</label>
        <input
          type="file"
          onChange={handleImageChange}
          className="w-full px-4 py-2 rounded-xl border border-border bg-background text-text outline-none file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary/10 file:text-primary hover:file:bg-primary/20 transition-all"
          accept="image/*"
        />
        {formData.image && (
          <img src={formData.image} alt="Preview" className="w-20 h-20 rounded-full object-cover mt-2 border-2 border-primary/20" />
        )}
      </div>

      <div className="space-y-2">
        <label className="text-sm font-bold text-text uppercase tracking-wide">Description / Bio</label>
        <textarea
          name="bio"
          value={formData.bio}
          onChange={handleChange}
          rows="3"
          className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:ring-4 focus:ring-primary/10 focus:border-primary outline-none text-text transition-all"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="space-y-2">
          <label className="text-sm font-bold text-text uppercase tracking-wide">LinkedIn</label>
          <input
            type="text"
            name="socialLinks.linkedin"
            value={formData.socialLinks?.linkedin || ''}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-border bg-background outline-none text-text focus:border-primary transition-all"
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-bold text-text uppercase tracking-wide">Twitter</label>
          <input
            type="text"
            name="socialLinks.twitter"
            value={formData.socialLinks?.twitter || ''}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-border bg-background outline-none text-text focus:border-primary transition-all"
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-bold text-text uppercase tracking-wide">Instagram</label>
          <input
            type="text"
            name="socialLinks.instagram"
            value={formData.socialLinks?.instagram || ''}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-border bg-background outline-none text-text focus:border-primary transition-all"
          />
        </div>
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
            className="w-6 h-6 rounded-lg border-border text-primary focus:ring-primary/20 transition-all cursor-pointer bg-background"
          />
          <span className="text-sm font-bold text-text group-hover:text-primary transition-colors">Active Status</span>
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
          {initialData ? 'Update Member' : 'Add Member'}
        </button>
      </div>
    </form>
  );
};

export default TeamMembersForm;
