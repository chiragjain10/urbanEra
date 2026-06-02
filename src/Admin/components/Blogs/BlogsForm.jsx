import React, { useState, useEffect } from 'react';
import { uploadImage } from '../Common/CloudinaryService';
import Loader from '../Common/Loader';

const BlogsForm = ({ initialData, onSubmit, onCancel, isLoading }) => {
  const [formData, setFormData] = useState({
    title: '',
    shortDescription: '',
    content: '',
    author: '',
    publishDate: new Date().toISOString().split('T')[0],
    blogImage: '',
    slug: '',
    isActive: true,
    ...initialData
  });
  const [imageFile, setImageFile] = useState(null);
  const [uploading, setUploading] = useState(false);

  // Generate slug from title
  useEffect(() => {
    if (!initialData && formData.title) {
      const slug = formData.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');
      setFormData(prev => ({ ...prev, slug }));
    }
  }, [formData.title, initialData]);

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
    let imageUrl = formData.blogImage;

    if (imageFile) {
      setUploading(true);
      try {
        imageUrl = await uploadImage(imageFile, "urban-era/blogs");
      } catch (error) {
        alert("Image upload failed");
        setUploading(false);
        return;
      }
      setUploading(false);
    }

    onSubmit({ ...formData, blogImage: imageUrl });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-sm font-bold text-text uppercase tracking-wide">Blog Title</label>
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
          <label className="text-sm font-bold text-text uppercase tracking-wide">Slug</label>
          <input
            type="text"
            name="slug"
            value={formData.slug}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-border bg-background/50 outline-none text-text focus:border-primary transition-all opacity-70"
            required
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-sm font-bold text-text uppercase tracking-wide">Author</label>
          <input
            type="text"
            name="author"
            value={formData.author}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-border bg-background outline-none text-text focus:border-primary transition-all"
            placeholder="e.g., Admin"
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-bold text-text uppercase tracking-wide">Publish Date</label>
          <input
            type="date"
            name="publishDate"
            value={formData.publishDate}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-border bg-background outline-none text-text focus:border-primary transition-all appearance-none cursor-pointer"
          />
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-bold text-text uppercase tracking-wide">Short Description</label>
        <textarea
          name="shortDescription"
          value={formData.shortDescription}
          onChange={handleChange}
          rows="2"
          className="w-full px-4 py-3 rounded-xl border border-border bg-background outline-none text-text focus:border-primary transition-all"
          placeholder="A brief summary for the blog list"
        />
      </div>

      <div className="space-y-2">
        <label className="text-sm font-bold text-text uppercase tracking-wide">Full Content</label>
        <textarea
          name="content"
          value={formData.content}
          onChange={handleChange}
          rows="8"
          className="w-full px-4 py-3 rounded-xl border border-border bg-background outline-none text-text focus:border-primary transition-all"
          required
        />
      </div>

      <div className="space-y-2">
        <label className="text-sm font-bold text-text uppercase tracking-wide">Featured Image</label>
        <input
          type="file"
          onChange={handleImageChange}
          className="w-full px-4 py-2 rounded-xl border border-border bg-background text-text outline-none file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary/10 file:text-primary hover:file:bg-primary/20 transition-all"
          accept="image/*"
        />
        {formData.blogImage && (
          <img src={formData.blogImage} alt="Preview" className="w-full h-48 object-cover rounded-xl border border-border mt-2 shadow-sm" />
        )}
      </div>

      <div className="flex items-center gap-6">
        <label className="flex items-center gap-3 cursor-pointer group">
          <input
            type="checkbox"
            name="isActive"
            checked={formData.isActive}
            onChange={handleChange}
            className="w-6 h-6 rounded-lg border-border text-primary bg-background transition-all"
          />
          <span className="text-sm font-bold text-text group-hover:text-primary transition-colors">Published</span>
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
          {initialData ? 'Update Blog' : 'Publish Blog'}
        </button>
      </div>
    </form>
  );
};

export default BlogsForm;
