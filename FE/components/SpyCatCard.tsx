'use client';

import { useState } from 'react';
import { SpyCat } from '@/lib/api';

interface SpyCatCardProps {
  cat: SpyCat;
  onUpdateSalary: (id: number, salary: number) => Promise<void>;
  onDelete: (id: number) => Promise<void>;
  isLoading: boolean;
}

export default function SpyCatCard({ cat, onUpdateSalary, onDelete, isLoading }: SpyCatCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [newSalary, setNewSalary] = useState(cat.salary);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const handleSalaryUpdate = async () => {
    if (newSalary !== cat.salary) {
      await onUpdateSalary(cat.id, newSalary);
    }
    setIsEditing(false);
  };

  const handleDelete = async () => {
    await onDelete(cat.id);
    setShowDeleteConfirm(false);
  };

  const cancelEdit = () => {
    setNewSalary(cat.salary);
    setIsEditing(false);
  };

  return (
    <div className="card">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">{cat.name}</h3>
          <p className="text-sm text-gray-600">ID: {cat.id}</p>
        </div>
        <div className="flex space-x-2">
          <button
            onClick={() => setIsEditing(!isEditing)}
            disabled={isLoading}
            className="btn-secondary text-sm px-3 py-1 disabled:opacity-50"
          >
            {isEditing ? 'Cancel' : 'Edit Salary'}
          </button>
          <button
            onClick={() => setShowDeleteConfirm(true)}
            disabled={isLoading}
            className="btn-danger text-sm px-3 py-1 disabled:opacity-50"
          >
            Delete
          </button>
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex justify-between">
          <span className="text-sm font-medium text-gray-700">Breed:</span>
          <span className="text-sm text-gray-900">{cat.breed}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-sm font-medium text-gray-700">Experience:</span>
          <span className="text-sm text-gray-900">{cat.years_of_experience} years</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-sm font-medium text-gray-700">Salary:</span>
          {isEditing ? (
            <div className="flex items-center space-x-2">
              <input
                type="number"
                value={newSalary}
                onChange={(e) => setNewSalary(parseInt(e.target.value) || 0)}
                min="0"
                className="w-24 px-2 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
              <button
                onClick={handleSalaryUpdate}
                disabled={isLoading}
                className="bg-green-600 hover:bg-green-700 text-white text-xs px-2 py-1 rounded disabled:opacity-50"
              >
                Save
              </button>
              <button
                onClick={cancelEdit}
                disabled={isLoading}
                className="bg-gray-500 hover:bg-gray-600 text-white text-xs px-2 py-1 rounded disabled:opacity-50"
              >
                Cancel
              </button>
            </div>
          ) : (
            <span className="text-sm text-gray-900 font-medium">${cat.salary}</span>
          )}
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-xl max-w-sm w-full mx-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Confirm Delete</h3>
            <p className="text-gray-600 mb-4">
              Are you sure you want to delete {cat.name}? This action cannot be undone.
            </p>
            <div className="flex space-x-3">
              <button
                onClick={handleDelete}
                disabled={isLoading}
                className="btn-danger flex-1 disabled:opacity-50"
              >
                {isLoading ? 'Deleting...' : 'Delete'}
              </button>
              <button
                onClick={() => setShowDeleteConfirm(false)}
                disabled={isLoading}
                className="btn-secondary flex-1 disabled:opacity-50"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
