import React from 'react';
import Table from '../Common/Table';

const BlogsList = ({ data, onEdit, onDelete, isLoading }) => {
  const headers = ["Image", "Title", "Author", "Date", "Status"];

  const processedData = data.map(item => ({
    ...item,
    render: (header, row) => {
      switch (header) {
        case "Image":
          return (
            <img 
              src={row.blogImage || 'https://via.placeholder.com/150'} 
              alt={row.title} 
              className="w-12 h-12 rounded-lg object-cover border border-border"
            />
          );
        case "Title":
          return <span className="font-semibold line-clamp-1">{row.title}</span>;
        case "Author":
          return <span className="text-text-muted">{row.author || 'Admin'}</span>;
        case "Date":
          return <span className="text-xs">{row.publishDate}</span>;
        case "Status":
          return (
            <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase ${
              row.isActive ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
            }`}>
              {row.isActive ? "Published" : "Draft"}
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
      emptyMessage="No blogs found."
    />
  );
};

export default BlogsList;
