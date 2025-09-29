// src/components/admin/JobList.jsx (REPLACE ALL CONTENT)

import React from 'react';
import { useJobData } from '../../api/JobDataContext';
import Button from '../ui/Button';

// The component now accepts the 'onEdit' function as a prop
function JobList({ onEdit }) { 
  // Access jobs, loading, AND the deleteJob function from the context
  const { jobs, loading, deleteJob } = useJobData();

  const handleDelete = async (id, clientName) => {
    // Standard confirmation dialogue before deletion
    if (window.confirm(`Are you sure you want to delete the job for ${clientName}?`)) {
      try {
        await deleteJob(id);
        // The list will automatically refresh thanks to the context provider
      } catch (error) {
        alert('Error deleting job. Please try again.');
      }
    }
  };

  if (loading) {
    return <p className="text-center text-gray-500">Loading jobs...</p>;
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg">
      <h3 className="text-2xl font-bold mb-4 text-gray-800 border-b pb-2">
        Current Job List ({jobs.length})
      </h3>
      
      {jobs.length === 0 ? (
        <p className="text-gray-500">No jobs found. Add one using the form.</p>
      ) : (
        <ul className="space-y-4">
          {jobs.map((job) => (
            <li 
              key={job.id} 
              className="p-4 border rounded-lg bg-gray-50 flex justify-between items-center"
            >
              <div>
                <p className="font-semibold text-lg text-blue-700">{job.clientName || 'N/A'}</p>
                <p className="text-sm text-gray-500">
                  Status: <span className={`font-medium ${job.status === 'Open' ? 'text-red-600' : 'text-green-600'}`}>{job.status}</span>
                </p>
              </div>
              {/* Action Buttons */}
              <div className="flex space-x-2">
                <Button 
                  variant="secondary" 
                  className="text-xs py-1 px-2"
                  onClick={() => onEdit(job.id)} // Calls the handler from AdminDashboard
                >
                  Edit
                </Button>
                <Button 
                  variant="danger" 
                  className="text-xs py-1 px-2"
                  onClick={() => handleDelete(job.id, job.clientName)}
                >
                  Delete
                </Button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default JobList;
