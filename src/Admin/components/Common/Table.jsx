import React from 'react';
import { FiEdit2, FiTrash2 } from 'react-icons/fi';
import Loader from './Loader';

const Table = ({ headers, data, onEdit, onDelete, isLoading, emptyMessage = "No records found" }) => {
  if (isLoading) {
    return (
      <div className="py-20">
        <Loader size="lg" />
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div className="py-20 text-center text-gray-500">
        <p>{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-border">
      <table className="w-full text-left">
        <thead className="bg-surface/50 border-b border-border">
          <tr>
            {headers.map((header, index) => (
              <th key={index} className="px-6 py-4 text-sm font-bold text-text uppercase tracking-wider">
                {header}
              </th>
            ))}
            <th className="px-6 py-4 text-sm font-bold text-text uppercase tracking-wider text-right">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border bg-surface">
          {data.map((item, rowIndex) => (
            <tr key={item.id || rowIndex} className="hover:bg-primary/5 transition-colors">
              {headers.map((header, colIndex) => (
                <td key={colIndex} className="px-6 py-4 text-sm text-text font-medium">
                  {item.render ? item.render(header, item) : item[header.toLowerCase().replace(/\s+/g, '')]}
                </td>
              ))}
              <td className="px-6 py-4 text-right">
                <div className="flex justify-end gap-2">
                  <button
                    onClick={() => onEdit(item)}
                    className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                    title="Edit"
                  >
                    <FiEdit2 className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => onDelete(item)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    title="Delete"
                  >
                    <FiTrash2 className="w-5 h-5" />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Table;
