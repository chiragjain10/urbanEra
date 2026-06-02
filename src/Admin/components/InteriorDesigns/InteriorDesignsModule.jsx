import React, { useState, useEffect } from 'react';
import { FiPlus, FiSearch } from 'react-icons/fi';
import { toast } from 'react-toastify';
import InteriorDesignsList from './InteriorDesignsList';
import InteriorDesignsForm from './InteriorDesignsForm';
import Modal from '../Common/Modal';
import DeleteConfirmModal from '../Common/DeleteConfirmModal';
import { 
  getAllDocuments, 
  createDocument, 
  updateDocument, 
  deleteDocument, 
  COLLECTIONS 
} from '../Common/FirebaseService';

const InteriorDesignsModule = () => {
  const [items, setItems] = useState([]);
  const [filteredItems, setFilteredItems] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const data = await getAllDocuments(COLLECTIONS.INTERIOR_DESIGNS);
      setItems(data);
      setFilteredItems(data);
    } catch (error) {
      toast.error("Failed to fetch interior designs");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    const filtered = items.filter(item => 
      (item.title || item.name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (item.category || '').toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredItems(filtered);
  }, [searchTerm, items]);

  const handleFormSubmit = async (data) => {
    setIsLoading(true);
    try {
      if (selectedItem) {
        await updateDocument(COLLECTIONS.INTERIOR_DESIGNS, selectedItem.id, data);
        toast.success("Interior design updated");
      } else {
        await createDocument(COLLECTIONS.INTERIOR_DESIGNS, data);
        toast.success("Interior design added");
      }
      setIsFormOpen(false);
      fetchData();
    } catch (error) {
      toast.error("Operation failed");
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteConfirm = async () => {
    setIsLoading(true);
    try {
      await deleteDocument(COLLECTIONS.INTERIOR_DESIGNS, selectedItem.id);
      toast.success("Deleted successfully");
      setIsDeleteOpen(false);
      fetchData();
    } catch (error) {
      toast.error("Delete failed");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-text">Interior Designs</h2>
          <p className="text-text-muted text-sm">Manage interior design projects</p>
        </div>
        <button onClick={() => { setSelectedItem(null); setIsFormOpen(true); }} className="flex items-center justify-center gap-2 px-6 py-3 bg-primary text-white rounded-xl font-semibold hover:bg-primary/90 transition-all shadow-lg shadow-primary/20">
          <FiPlus /> Add New Interior
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-surface p-6 rounded-2xl border border-border shadow-sm">
          <p className="text-text-muted text-sm font-bold uppercase tracking-wider">Total Records</p>
          <h4 className="text-4xl font-black mt-2 text-text">{items.length}</h4>
        </div>
        <div className="md:col-span-2 relative group">
          <FiSearch className="absolute left-5 top-1/2 -translate-y-1/2 text-text-muted text-xl group-focus-within:text-primary transition-colors" />
          <input
            type="text"
            placeholder="Search by title or category..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full h-full pl-14 pr-6 py-4 bg-surface border border-border rounded-2xl outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all text-text font-medium placeholder:text-text-muted/50"
          />
        </div>
      </div>

      <div className="bg-surface rounded-2xl border border-border shadow-premium overflow-hidden">
        <InteriorDesignsList 
          data={filteredItems} 
          onEdit={(item) => { setSelectedItem(item); setIsFormOpen(true); }} 
          onDelete={(item) => { setSelectedItem(item); setIsDeleteOpen(true); }} 
          isLoading={isLoading} 
        />
      </div>

      <Modal isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} title={selectedItem ? "Edit Interior Design" : "Add New Interior Design"} maxWidth="max-w-4xl">
        <InteriorDesignsForm initialData={selectedItem} onSubmit={handleFormSubmit} onCancel={() => setIsFormOpen(false)} isLoading={isLoading} />
      </Modal>

      <DeleteConfirmModal isOpen={isDeleteOpen} onClose={() => setIsDeleteOpen(false)} onConfirm={handleDeleteConfirm} message={`Delete ${selectedItem?.title || selectedItem?.name}?`} />
    </div>
  );
};

export default InteriorDesignsModule;
