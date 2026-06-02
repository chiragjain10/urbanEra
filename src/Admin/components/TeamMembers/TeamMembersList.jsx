import React from 'react';
import Table from '../Common/Table';

const TeamMembersList = ({ data, onEdit, onDelete, isLoading }) => {
  const headers = ["Image", "Name", "Role", "Order", "Status"];

  const processedData = data.map(item => ({
    ...item,
    render: (header, row) => {
      switch (header) {
        case "Image":
          return (
            <img 
              src={row.image || 'https://via.placeholder.com/150'} 
              alt={row.name} 
              className="w-10 h-10 rounded-full object-cover border border-border"
            />
          );
        case "Name":
          return <span className="font-semibold">{row.name}</span>;
        case "Role":
          return <span className="text-text-muted">{row.role}</span>;
        case "Order":
          return <span className="px-2 py-1 bg-gray-100 rounded text-xs">{row.order}</span>;
        case "Status":
          return (
            <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase ${
              row.isActive 
                ? "bg-green-100 text-green-700" 
                : "bg-red-100 text-red-700"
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
      emptyMessage="No team members found. Click 'Add New' to create one."
    />
  );
};

export default TeamMembersList;
