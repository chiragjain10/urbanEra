import React, { useState, useEffect } from 'react';
import { FiPlus, FiSearch } from 'react-icons/fi';
import { toast } from 'react-toastify';
import TeamMembersList from './TeamMembersList';
import TeamMembersForm from './TeamMembersForm';
import Modal from '../Common/Modal';
import DeleteConfirmModal from '../Common/DeleteConfirmModal';
import { 
  getAllDocuments, 
  createDocument, 
  updateDocument, 
  deleteDocument, 
  COLLECTIONS 
} from '../Common/FirebaseService';

const TeamMembersModule = () => {
  const [items, setItems] = useState([]);
  const [filteredItems, setFilteredItems] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  
  // Modals state
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const data = await getAllDocuments(COLLECTIONS.TEAM_MEMBERS);
      setItems(data);
      setFilteredItems(data);
    } catch (error) {
      toast.error("Failed to fetch team members");
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    const filtered = items.filter(item => 
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.role.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredItems(filtered);
  }, [searchTerm, items]);

  const handleAdd = () => {
    setSelectedItem(null);
    setIsFormOpen(true);
  };

  const handleEdit = (item) => {
    setSelectedItem(item);
    setIsFormOpen(true);
  };

  const handleDeleteClick = (item) => {
    setSelectedItem(item);
    setIsDeleteOpen(true);
  };

  const handleFormSubmit = async (data) => {
    setIsLoading(true);
    try {
      if (selectedItem) {
        await updateDocument(COLLECTIONS.TEAM_MEMBERS, selectedItem.id, data);
        toast.success("Team member updated successfully");
      } else {
        await createDocument(COLLECTIONS.TEAM_MEMBERS, data);
        toast.success("Team member added successfully");
      }
      setIsFormOpen(false);
      fetchData();
    } catch (error) {
      toast.error(selectedItem ? "Failed to update member" : "Failed to add member");
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteConfirm = async () => {
    setIsLoading(true);
    try {
      await deleteDocument(COLLECTIONS.TEAM_MEMBERS, selectedItem.id);
      toast.success("Team member deleted successfully");
      setIsDeleteOpen(false);
      fetchData();
    } catch (error) {
      toast.error("Failed to delete team member");
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-text">Team Members</h2>
          <p className="text-text-muted text-sm">Manage your team members and their profiles</p>
        </div>
        <button
          onClick={handleAdd}
          className="flex items-center justify-center gap-2 px-6 py-3 bg-primary text-white rounded-xl font-semibold hover:bg-primary/90 transition-all shadow-lg shadow-primary/20"
        >
          <FiPlus /> Add New Member
        </button>
      </div>

      {/* Stats and Search */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-surface p-6 rounded-2xl border border-border shadow-sm">
          <p className="text-text-muted text-sm font-bold uppercase tracking-wider">Total Records</p>
          <h4 className="text-4xl font-black mt-2 text-text">{items.length}</h4>
        </div>
        <div className="md:col-span-2 relative group">
          <FiSearch className="absolute left-5 top-1/2 -translate-y-1/2 text-text-muted text-xl group-focus-within:text-primary transition-colors" />
          <input
            type="text"
            placeholder="Search by name or role..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full h-full pl-14 pr-6 py-4 bg-surface border border-border rounded-2xl outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all text-text font-medium placeholder:text-text-muted/50"
          />
        </div>
      </div>

      {/* Data Table */}
      <div className="bg-surface rounded-2xl border border-border shadow-premium overflow-hidden">
        <TeamMembersList 
          data={filteredItems} 
          onEdit={handleEdit} 
          onDelete={handleDeleteClick} 
          isLoading={isLoading} 
        />
      </div>

      {/* Modals */}
      <Modal
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        title={selectedItem ? "Edit Team Member" : "Add New Team Member"}
      >
        <TeamMembersForm
          initialData={selectedItem}
          onSubmit={handleFormSubmit}
          onCancel={() => setIsFormOpen(false)}
          isLoading={isLoading}
        />
      </Modal>

      <DeleteConfirmModal
        isOpen={isDeleteOpen}
        onClose={() => setIsDeleteOpen(false)}
        onConfirm={handleDeleteConfirm}
        message={`Are you sure you want to delete ${selectedItem?.name}?`}
      />
    </div>
  );
};

export default TeamMembersModule;
