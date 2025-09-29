// src/api/jobDataService.js

import { db } from './db'; // Import the Dexie instance

// --- Core Data Access Methods (The Repository) ---

export const jobDataService = {
  
  // --- CREATE METHOD (Now saves to Sync Queue) ---
  
  /**
   * Adds a new job entry to the database. Saves to local 'jobs' table and 'syncQueue'.
   * @param {Object} job - The job data object.
   * @returns {Promise<number>} The temporary local ID of the job.
   */
  addJob: async (job) => {
    const jobPayload = {
      ...job,
      localTimestamp: new Date().toISOString(),
      // We assign a temporary negative ID so we can reference it locally 
      // before the cloud sync gives it a real positive ID.
      id: -(new Date().getTime()), 
    };
    
    try {
      // 1. Add job to local 'jobs' store immediately for the user's view
      const localId = await db.jobs.add(jobPayload);

      // 2. Add action to the 'syncQueue'
      const queueId = await db.syncQueue.add({
        action: 'ADD_JOB',
        payload: jobPayload,
        timestamp: jobPayload.localTimestamp,
      });

      console.log(`Job added locally (ID: ${localId}) and queued for sync (Queue ID: ${queueId})`);
      return localId; 
    } catch (error) {
      console.error("Error adding job locally/to queue:", error);
      throw error;
    }
  },

  // --- READ METHOD (ALL) ---

  /**
   * Retrieves all jobs from the database.
   * @returns {Promise<Array<Object>>} An array of all job objects.
   */
  getAllJobs: async () => {
    try {
      return await db.jobs.toArray();
    } catch (error) {
      console.error("Error getting all jobs:", error);
      return [];
    }
  },
  
  // --- READ METHOD (SINGLE) ---

  /**
   * Gets a job by its ID.
   * @param {number} id - The ID of the job to retrieve.
   * @returns {Promise<Object | undefined>} The job object or undefined if not found.
   */
  getJobById: async (id) => {
    try {
      return await db.jobs.get(id);
    } catch (error) {
      console.error("Error retrieving job:", error);
      return undefined;
    }
  },

  // --- UPDATE METHOD (Now saves to Sync Queue) ---

  /**
   * Updates an existing job. Saves to local 'jobs' table and 'syncQueue'.
   * @param {number} id - The ID of the job to update.
   * @param {Object} changes - The changes to apply to the job.
   * @returns {Promise<number>} Returns 1 on success, 0 if not found.
   */
  updateJob: async (id, changes) => {
    try {
      // 1. Update job in local 'jobs' store immediately
      await db.jobs.update(id, changes);

      // 2. Add action to the 'syncQueue'
      const queueId = await db.syncQueue.add({
        action: 'UPDATE_JOB',
        payload: { id, changes },
        timestamp: new Date().toISOString(),
      });
      
      console.log(`Job ID ${id} updated locally and queued for sync (Queue ID: ${queueId})`);
      return 1;
    } catch (error) {
      console.error("Error updating job locally/to queue:", error);
      throw error;
    }
  },
  
  // --- DELETE METHOD (Needs to be updated for sync, but remains direct for now) ---
  
  /**
   * Deletes a job by its ID. (NOTE: For simplicity, this is not yet queued for sync.)
   * @param {number} id - The ID of the job to delete.
   * @returns {Promise<void>} 
   */
  deleteJob: async (id) => {
    try {
      await db.jobs.delete(id);
      console.log(`Job deleted with ID: ${id}`);
    } catch (error) {
      console.error("Error deleting job:", error);
      throw error;
    }
  },

  // --- CLIENT METHODS ---

  /**
   * Adds a new client entry to the database.
   * @param {Object} client - The client data object.
   * @returns {Promise<number>} The ID of the newly added client.
   */
  addClient: async (client) => {
    try {
      const id = await db.clients.add(client);
      console.log(`Client added with ID: ${id}`);
      return id;
    } catch (error) {
      if (error.name === 'ConstraintError') {
         console.error("Client with this email/name already exists.");
      }
      console.error("Error adding client:", error);
      throw error;
    }
  },
};
