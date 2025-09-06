'use client';

import { useState, useEffect } from 'react';
import { apiService, SpyCat, CreateCatData } from '@/lib/api';
import SpyCatForm from '@/components/SpyCatForm';
import SpyCatCard from '@/components/SpyCatCard';
import ErrorMessage from '@/components/ErrorMessage';
import SuccessMessage from '@/components/SuccessMessage';

export default function Home() {
  const [cats, setCats] = useState<SpyCat[]>([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  // Load cats on component mount
  useEffect(() => {
    loadCats();
  }, []);

  const loadCats = async () => {
    try {
      setLoading(true);
      setError(null);
      const catsData = await apiService.getCats();
      setCats(catsData);
    } catch (err: any) {
      setError(err.message || 'Failed to load spy cats');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateCat = async (catData: CreateCatData) => {
    try {
      setActionLoading(true);
      setError(null);
      setSuccess(null);
      
      const newCat = await apiService.createCat(catData);
      setCats(prev => [...prev, newCat]);
      setSuccess(`Successfully added ${newCat.name} to the agency!`);
      
      // Auto-dismiss success message after 3 seconds
      setTimeout(() => setSuccess(null), 3000);
    } catch (err: any) {
      setError(err.message || 'Failed to create spy cat');
    } finally {
      setActionLoading(false);
    }
  };

  const handleUpdateSalary = async (id: number, salary: number) => {
    try {
      setActionLoading(true);
      setError(null);
      setSuccess(null);
      
      const updatedCat = await apiService.updateCatSalary(id, salary);
      setCats(prev => prev.map(cat => cat.id === id ? updatedCat : cat));
      setSuccess(`Successfully updated ${updatedCat.name}'s salary!`);
      
      // Auto-dismiss success message after 3 seconds
      setTimeout(() => setSuccess(null), 3000);
    } catch (err: any) {
      setError(err.message || 'Failed to update cat salary');
    } finally {
      setActionLoading(false);
    }
  };

  const handleDeleteCat = async (id: number) => {
    try {
      setActionLoading(true);
      setError(null);
      setSuccess(null);
      
      const deletedCat = await apiService.deleteCat(id);
      setCats(prev => prev.filter(cat => cat.id !== id));
      setSuccess(`Successfully removed ${deletedCat.name} from the agency!`);
      
      // Auto-dismiss success message after 3 seconds
      setTimeout(() => setSuccess(null), 3000);
    } catch (err: any) {
      setError(err.message || 'Failed to delete spy cat');
    } finally {
      setActionLoading(false);
    }
  };

  const dismissError = () => setError(null);
  const dismissSuccess = () => setSuccess(null);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading spy cats...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="px-4 sm:px-0">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Spy Cats Management</h1>
        <p className="text-gray-600">
          Manage your elite team of spy cats. Add new agents, update their salaries, and maintain your covert operations.
        </p>
      </div>

      {/* Messages */}
      {error && <ErrorMessage message={error} onDismiss={dismissError} />}
      {success && <SuccessMessage message={success} onDismiss={dismissSuccess} />}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Add Cat Form */}
        <div className="lg:col-span-1">
          <SpyCatForm onSubmit={handleCreateCat} isLoading={actionLoading} />
        </div>

        {/* Cats List */}
        <div className="lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-semibold text-gray-900">
              Active Spy Cats ({cats.length})
            </h2>
            <button
              onClick={loadCats}
              disabled={loading || actionLoading}
              className="btn-secondary text-sm disabled:opacity-50"
            >
              {loading ? 'Refreshing...' : 'Refresh'}
            </button>
          </div>

          {cats.length === 0 ? (
            <div className="card text-center py-12">
              <div className="text-gray-400 mb-4">
                <svg className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2 2v-5m16 0h-6m-4 0H4" />
                </svg>
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No Spy Cats Yet</h3>
              <p className="text-gray-600">
                Start building your elite team by adding your first spy cat using the form on the left.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {cats.map((cat) => (
                <SpyCatCard
                  key={cat.id}
                  cat={cat}
                  onUpdateSalary={handleUpdateSalary}
                  onDelete={handleDeleteCat}
                  isLoading={actionLoading}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
