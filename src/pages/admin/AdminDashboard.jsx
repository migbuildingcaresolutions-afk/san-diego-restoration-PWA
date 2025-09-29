// src/pages/admin/AdminDashboard.jsx

import React, { useState } from 'react'; // Import useState
import Button from '../../components/ui/Button';
import { useNavigate } from 'react-router-dom';
import JobForm from '../../components/admin/JobForm'; 
import JobList from '../../components/admin/JobList'; 
import { useJobData } from '../../api/JobDataContext'; // Import useJobData

function AdminDashboard() {
  const navigate = useNavigate();
  // State to hold the job currently being edited (will hold the full job object)
  const [jobToEdit, setJobToEdit] = useState(null); 
  const { jobs } = useJobData(); // Get all jobs to find the one to edit

  const handleEditClick = (id) => {
    // Find the full job object from the list to pass to the form
    const job = jobs.find(j => j.id === id);
    // If job is found, set it to the state, which triggers the form to open in edit mode
    if (job) {
        setJobToEdit(job);
    }
  };
  
  return (
    <div className="p-8 space-y-8">
      <div className="flex justify-between items-center pb-4 border-b">
        <h1 className="text-3xl font-bold text-gray-800">Administrator Dashboard</h1>
        <Button 
          onClick={() => navigate('/')} 
          variant="secondary"
        >
          Go Back to Home
        </Button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2">
          {/* Pass the edit handler down to the list */}
          <JobList onEdit={handleEditClick} /> 
        </div>
        
        <div className="md:col-span-1">
          {/* Pass the state variables to the form */}
          <JobForm editingJob={jobToEdit} setEditingJob={setJobToEdit} />
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard; // <-- The component MUST export itself
