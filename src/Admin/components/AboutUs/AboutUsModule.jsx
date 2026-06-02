import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { uploadImage } from '../Common/CloudinaryService';
import Loader from '../Common/Loader';
import { getAboutUs, updateAboutUs } from '../Common/FirebaseService';

const AboutUsModule = () => {
  const [formData, setFormData] = useState({
    heading: '',
    subheading: '',
    description: '',
    mission: '',
    vision: '',
    aboutImage: ''
  });
  const [imageFile, setImageFile] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      try {
        const data = await getAboutUs();
        if (data) {
          // Map old aboutText to heading if heading is missing
          setFormData({
            ...data,
            heading: data.heading || data.aboutText || '',
          });
        }
      } catch (error) {
        toast.error("Failed to load About Us content");
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e) => {
    if (e.target.files[0]) {
      setImageFile(e.target.files[0]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setUploading(true);
    
    try {
      let imageUrl = formData.aboutImage;
      if (imageFile) {
        imageUrl = await uploadImage(imageFile, "urban-era/about");
      }

      await updateAboutUs({ ...formData, aboutImage: imageUrl });
      toast.success("About Us updated successfully");
    } catch (error) {
      toast.error("Update failed");
    } finally {
      setUploading(false);
    }
  };

  if (isLoading) return <div className="py-20"><Loader size="lg" /></div>;

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-text">About Us</h2>
          <p className="text-text-muted text-sm">Update company information, mission, and vision</p>
        </div>
      </div>

      <div className="bg-surface p-8 rounded-2xl border border-border shadow-premium">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-text uppercase tracking-wide">Heading</label>
              <input
                type="text"
                name="heading"
                value={formData.heading}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-border bg-background outline-none text-text focus:border-primary transition-all"
                required
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-text uppercase tracking-wide">Subheading</label>
              <input
                type="text"
                name="subheading"
                value={formData.subheading}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-border bg-background outline-none text-text focus:border-primary transition-all"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-text uppercase tracking-wide">Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="4"
              className="w-full px-4 py-3 rounded-xl border border-border bg-background outline-none text-text focus:border-primary transition-all"
              required
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-text uppercase tracking-wide">Mission</label>
              <textarea
                name="mission"
                value={formData.mission}
                onChange={handleChange}
                rows="3"
                className="w-full px-4 py-3 rounded-xl border border-border bg-background outline-none text-text focus:border-primary transition-all"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-text uppercase tracking-wide">Vision</label>
              <textarea
                name="vision"
                value={formData.vision}
                onChange={handleChange}
                rows="3"
                className="w-full px-4 py-3 rounded-xl border border-border bg-background outline-none text-text focus:border-primary transition-all"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-text uppercase tracking-wide">Image</label>
            <input type="file" onChange={handleImageChange} className="w-full text-xs text-text file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary/10 file:text-primary transition-all" accept="image/*" />
            {formData.aboutImage && (
              <img src={formData.aboutImage} alt="About Us" className="w-full h-64 object-cover rounded-xl border border-border mt-2 shadow-sm" />
            )}
          </div>

          <div className="flex justify-end pt-6 border-t border-border/50">
            <button
              type="submit"
              disabled={uploading}
              className="px-10 py-4 bg-primary text-white rounded-xl font-bold hover:bg-primary/90 transition-all shadow-lg shadow-primary/20 flex items-center gap-2 active:scale-95"
            >
              {uploading && <Loader size="sm" color="white" />}
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AboutUsModule;
