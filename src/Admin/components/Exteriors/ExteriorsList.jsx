import React from 'react';
import Table from '../Common/Table';

const ExteriorsList = ({ data, onEdit, onDelete, isLoading }) => {
  const headers = ["Image", "Title", "Style", "Location", "Status"];

  const processedData = data.map(item => ({
    ...item,
    render: (header, row) => {
      switch (header) {
        case "Image":
          return (
            <img 
              src={row.exteriorImage || 'https://via.placeholder.com/150'} 
              alt={row.title} 
              className="w-12 h-12 rounded-lg object-cover border border-border"
            />
          );
        case "Title":
          return <span className="font-semibold">{row.title}</span>;
        case "Style":
          return <span className="text-text-muted">{row.style}</span>;
        case "Location":
          return <span className="text-xs">{row.location || 'N/A'}</span>;
        case "Status":
          return (
            <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase ${
              row.isActive ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
            }`}>
              {row.isActive ? "Visible" : "Hidden"}
            </span>
          );
        default:
          return row[header.toLowerCase()];
      }
    }
  }));

  return (
    <Table 
      headers={headers} 
      data={processedData} 
      onEdit={onEdit} 
      onDelete={onDelete} 
      isLoading={isLoading}
      emptyMessage="No exterior designs found."
    />
  );
};

export default ExteriorsList;
