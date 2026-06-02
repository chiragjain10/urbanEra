// components/TeamManagement.jsx
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FaEdit, FaTrash, FaUpload, FaSave } from "react-icons/fa";

const TeamManagement = ({
  formData,
  onInputChange,
  onImageUpload,
  onSave,
  onDelete,
  onEdit,
  isUploading,
  uploadProgress,
  isEditing,
  teamMembers = []
}) => {
  const [localMembers, setLocalMembers] = useState(teamMembers);
  const [sortOrder, setSortOrder] = useState([]);

  // Sync when teamMembers prop changes
  useEffect(() => {
    setLocalMembers(teamMembers);
  }, [teamMembers]);

  const handleDragStart = (e, index) => {
    e.dataTransfer.setData("index", index);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e, newIndex) => {
    e.preventDefault();
    const oldIndex = e.dataTransfer.getData("index");
    if (oldIndex === newIndex) return;

    const updatedMembers = [...localMembers];
    const [movedMember] = updatedMembers.splice(oldIndex, 1);
    updatedMembers.splice(newIndex, 0, movedMember);
    
    // Update order property
    const withOrder = updatedMembers.map((member, idx) => ({
      ...member,
      order: idx
    }));
    
    setLocalMembers(withOrder);
  };

  const handleSaveOrder = async () => {
    try {
      // Here you would save the new order to Firebase
      // This requires updating each document with its new order
      console.log("New order:", localMembers.map(m => ({ id: m.id, order: m.order })));
      alert("Order saved! (Implement Firebase update logic)");
    } catch (error) {
      console.error("Error saving order:", error);
    }
  };

  return (
    <div className="space-y-8">
      <h3 className="text-2xl font-semibold text-black">
        {isEditing ? "Edit Team Member" : "Add New Team Member"}
      </h3>

      {/* Team Member Form */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div>
          <label className="block text-sm font-medium mb-2">Full Name</label>
          <input
            type="text"
            name="name"
            placeholder="Enter full name"
            value={formData.name || ""}
            onChange={onInputChange}
            className="w-full px-4 py-3 rounded-md border"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Role/Position</label>
          <input
            type="text"
            name="role"
            placeholder="e.g., Head of Project Management"
            value={formData.role || ""}
            onChange={onInputChange}
            className="w-full px-4 py-3 rounded-md border"
            required
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium mb-2">Profile Image</label>
          <div className="flex items-center gap-4">
            <div className="flex-1">
              <input
                type="file"
                accept="image/*"
                onChange={(e) => onImageUpload(e, "image")}
                className="w-full px-4 py-2 border rounded-md"
              />
              {isUploading && (
                <div className="mt-2">
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${uploadProgress}%` }}
                    ></div>
                  </div>
                  <p className="text-sm text-gray-600 mt-1">
                    Uploading: {uploadProgress}%
                  </p>
                </div>
              )}
            </div>
            
            {formData.image && (
              <div className="relative">
                <img 
                  src={formData.image} 
                  alt="Preview" 
                  className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-md"
                />
                <div className="absolute -bottom-1 -right-1 bg-green-500 text-white rounded-full p-1">
                  <FaUpload size={12} />
                </div>
              </div>
            )}
          </div>
          <p className="text-sm text-gray-500 mt-2">
            Recommended: Square image, 500x500 pixels, max 2MB
          </p>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Display Order</label>
          <input
            type="number"
            name="order"
            placeholder="0"
            value={formData.order || localMembers.length}
            onChange={onInputChange}
            className="w-full px-4 py-3 rounded-md border"
            min="0"
          />
          <p className="text-sm text-gray-500 mt-1">
            Lower numbers appear first
          </p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-4">
        <motion.button
          type="button"
          onClick={onSave}
          className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-md font-semibold flex items-center justify-center gap-2"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          disabled={isUploading}
        >
          <FaSave />
          {isUploading ? "Saving..." : (isEditing ? "Update Member" : "Add Member")}
        </motion.button>

        {isEditing && (
          <motion.button
            type="button"
            onClick={() => onDelete()}
            className="px-6 bg-red-500 hover:bg-red-600 text-white py-3 rounded-md font-semibold"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <FaTrash />
          </motion.button>
        )}
      </div>

      {/* Team Members List */}
      <div className="mt-12">
        <div className="flex justify-between items-center mb-4">
          <h4 className="text-xl font-semibold text-black">Team Members ({localMembers.length})</h4>
          <button
            type="button"
            onClick={handleSaveOrder}
            className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
          >
            Save Order
          </button>
        </div>

        {localMembers.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            No team members added yet. Add your first member above.
          </div>
        ) : (
          <div className="space-y-4">
            {localMembers
              .sort((a, b) => (a.order || 0) - (b.order || 0))
              .map((member, index) => (
                <div
                  key={member.id}
                  draggable
                  onDragStart={(e) => handleDragStart(e, index)}
                  onDragOver={handleDragOver}
                  onDrop={(e) => handleDrop(e, index)}
                  className="flex items-center gap-4 p-4 border rounded-lg bg-gray-50 hover:bg-gray-100 cursor-move transition-all"
                >
                  <div className="text-gray-400">
                    <div className="text-center">
                      <div className="text-lg font-bold">{index + 1}</div>
                      <div className="text-xs">Drag</div>
                    </div>
                  </div>

                  <div className="flex-shrink-0">
                    <img
                      src={member.image || "/default-avatar.png"}
                      alt={member.name}
                      className="w-16 h-16 rounded-full object-cover border-2 border-white shadow"
                      onError={(e) => {
                        e.target.src = "/default-avatar.png";
                      }}
                    />
                  </div>

                  <div className="flex-1">
                    <h5 className="font-semibold text-lg">{member.name}</h5>
                    <p className="text-gray-600">{member.role}</p>
                    <p className="text-xs text-gray-500 mt-1">
                      ID: {member.id} | Order: {member.order || 0}
                    </p>
                  </div>

                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        onEdit(member.id);
                      }}
                      className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 flex items-center gap-2"
                    >
                      <FaEdit /> Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => onDelete(member.id)}
                      className="px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 flex items-center gap-2"
                    >
                      <FaTrash /> Delete
                    </button>
                  </div>
                </div>
              ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default TeamManagement;