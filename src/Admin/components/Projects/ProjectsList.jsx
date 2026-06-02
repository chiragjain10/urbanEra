import React from 'react';
import Table from '../Common/Table';

const ProjectsList = ({ data, onEdit, onDelete, isLoading }) => {
  const headers = ["Image", "Name", "Location", "Year", "Status"];

  const processedData = data.map(item => ({
    ...item,
    render: (header, row) => {
      switch (header) {
        case "Image":
          return (
            <img 
              src={row.projectImage || row.imageUrl || 'https://via.placeholder.com/150'} 
              alt={row.name} 
              className="w-12 h-12 rounded-lg object-cover border border-border"
            />
          );
        case "Name":
          return <span className="font-semibold">{row.name || row.title}</span>;
        case "Location":
          return <span className="text-text-muted">{row.location}</span>;
        case "Year":
          return <span className="text-xs">{row.year || 'N/A'}</span>;
        case "Status":
          return (
            <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase ${
              row.isActive ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
            }`}>
              {row.isActive ? "Active" : "Inactive"}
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
      emptyMessage="No projects found."
    />
  );
};

export default ProjectsList;
