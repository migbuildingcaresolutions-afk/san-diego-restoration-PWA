// src/api/JobDataContext.jsx (REPLACE ALL CONTENT)

import React, { createContext, useContext, useEffect, useState } from 'react';
import { jobDataService } from './jobDataService';
import { syncEngine } from './syncEngine'; // <-- NEW IMPORT

// 1. Create the Context object
const JobDataContext = createContext();

// 2. Custom hook for easy access to the context
export const useJobData = () => {
  return useContext(JobDataContext);
};

// 3. Provider component that holds the state and logic
export const JobDataProvider = ({ children }) => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchJobs = async () => {
    setLoading(true);
    try {
      const jobList = await jobDataService.getAllJobs();
      setJobs(jobList);
    } catch (error) {
      console.error("Failed to fetch jobs:", error);
    } finally {
      setLoading(false);
    }
  };

  // --- REPLACED/UPDATED useEffect block for Syncing and Listeners ---
  useEffect(() => {
    // 1. Initial Data Load
    fetchJobs();

    // 2. Run sync engine on load (simulating connectivity check)
    // We wrap this in a timeout to ensure Dexie is fully initialized
    setTimeout(syncEngine, 500); 

    // 3. Listener to refresh the UI after syncEngine finishes
    const handleSyncComplete = () => {
        fetchJobs(); // Re-fetch the data to show latest synced state
    };
    window.addEventListener('syncComplete', handleSyncComplete);

    // Cleanup function: runs when component unmounts
    return () => {
        window.removeEventListener('syncComplete', handleSyncComplete);
    };
  }, []);
  // --- END NEW useEffect block ---

  const addJob = async (newJobData) => {
    try {
      // Note: addJob now saves to the syncQueue via jobDataService
      const newId = await jobDataService.addJob(newJobData);
      // We still fetchJobs here to update the list immediately with the local version
      await fetchJobs(); 
      return newId;
    } catch (error) {
      console.error("Failed to add job:", error);
      throw error;
    }
  };
  
  const updateJob = async (id, changes) => {
    try {
      // Note: updateJob now saves to the syncQueue via jobDataService
      await jobDataService.updateJob(id, changes);
      await fetchJobs();
      return true;
    } catch (error) {
      console.error(`Failed to update job ID ${id}:`, error);
      throw error;
    }
  };

  const deleteJob = async (id) => {
    try {
      // Note: deleteJob is still a direct action for simplicity
      await jobDataService.deleteJob(id);
      await fetchJobs();
      return true;
    } catch (error) {
      console.error(`Failed to delete job ID ${id}:`, error);
      throw error;
    }
  };

  // The value that will be passed down to consuming components
  const contextValue = {
    jobs,             
    loading,          
    addJob,           
    updateJob,        
    deleteJob,        
  };

  return (
    <JobDataContext.Provider value={contextValue}>
      {/* Show a loading indicator while the initial data is fetched */}
      {loading ? <div className="p-12 text-center text-xl">Loading PWA Data...</div> : children}
    </JobDataContext.Provider>
  );
};
