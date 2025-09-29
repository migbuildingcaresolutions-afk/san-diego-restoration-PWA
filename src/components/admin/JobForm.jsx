// src/components/admin/JobForm.jsx (REPLACE ALL CONTENT)

import React, { useState, useEffect } from 'react';
import { useJobData } from '../../api/JobDataContext';
import Button from '../ui/Button';

// JobForm now accepts an 'editingJob' prop and a function to close the form
function JobForm({ editingJob, setEditingJob }) {
  // Get functions to ADD and UPDATE data
  const { addJob, updateJob } = useJobData(); 
  
  const isEditing = !!editingJob; // True if we are editing an existing job

  // Initialize form state using the editingJob data or defaults
  const [clientName, setClientName] = useState(editingJob?.clientName || '');
  const [status, setStatus] = useState(editingJob?.status || 'Open');
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState('');

  // Effect to reset form state if a new job is selected for editing
  useEffect(() => {
    setClientName(editingJob?.clientName || '');
    setStatus(editingJob?.status || 'Open');
    setMessage('');
  }, [editingJob]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!clientName) return;

    setSubmitting(true);
    setMessage('');

    const jobData = {
      clientName: clientName.trim(),
      status: status,
    };

    try {
      if (isEditing) {
        // CALL THE UPDATE FUNCTION
        await updateJob(editingJob.id, jobData);
        setMessage(`Success! Job for ${jobData.clientName} updated.`);
        setEditingJob(null); // Close the edit form
      } else {
        // CALL THE ADD FUNCTION
        await addJob(jobData);
        setMessage(`Success! Job for ${jobData.clientName} added.`);
        setClientName(''); // Reset for new entry
      }
    } catch (error) {
      setMessage('Error saving job. Check console.');
    } finally {
      setSubmitting(false);
      setTimeout(() => setMessage(''), 3000);
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg">
      <h3 className="text-2xl font-bold mb-4 text-gray-800 border-b pb-2">
        {isEditing ? `Editing Job #${editingJob.id}` : 'Add New Job'}
      </h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* ... (Client Name Input remains the same) ... */}
        <div>
          <label htmlFor="clientName" className="block text-sm font-medium text-gray-700">Client Name</label>
          <input
            id="clientName"
            type="text"
            required
            value={clientName}
            onChange={(e) => setClientName(e.target.value)}
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
          />
        </div>

        {/* ... (Status Select remains the same) ... */}
        <div>
          <label htmlFor="status" className="block text-sm font-medium text-gray-700">Status</label>
          <select
            id="status"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
          >
            <option value="Open">Open</option>
            <option value="InProgress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>
        </div>
        
        <div className="flex space-x-2">
          <Button 
            type="submit" 
            disabled={submitting} 
            variant={isEditing ? 'secondary' : 'primary'}
          >
            {submitting ? 'Saving...' : (isEditing ? 'Save Changes' : 'Submit New Job')}
          </Button>

          {isEditing && (
            <Button 
              type="button" 
              variant="secondary"
              onClick={() => setEditingJob(null)}
            >
              Cancel Edit
            </Button>
          )}
        </div>

        {message && <p className={`mt-2 text-sm ${message.startsWith('Error') ? 'text-red-600' : 'text-green-600'}`}>{message}</p>}
      </form>
    </div>
  );
}

export default JobForm;
