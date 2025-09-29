// src/api/syncEngine.js

import { db } from './db';
import { jobDataService } from './jobDataService'; // To help clean up the local store

// --- SIMULATED CLOUD API ---
// This simulates sending data to a remote server and receiving a response.
const simulateCloudSync = async (item) => {
  return new Promise((resolve) => {
    // Simulate network delay
    setTimeout(() => {
      console.log(`[CLOUD SYNC] Processing action: ${item.action}`);
      
      // Simulate successful server response
      resolve({ 
        success: true, 
        message: `${item.action} completed on server.`,
        // In a real app, the server would return the REAL ID for ADD_JOB
        newId: item.action === 'ADD_JOB' ? Math.floor(Math.random() * 1000) + 1 : null 
      });
    }, 1500); // 1.5 second delay
  });
};


// --- SYNC ENGINE ---
export const syncEngine = async () => {
  console.log("--- Starting Sync Engine ---");
  
  const pendingItems = await db.syncQueue.orderBy('timestamp').toArray();
  
  if (pendingItems.length === 0) {
    console.log("No pending items to sync.");
    return;
  }
  
  console.log(`Found ${pendingItems.length} items to sync.`);

  for (const item of pendingItems) {
    try {
      const serverResponse = await simulateCloudSync(item);

      if (serverResponse.success) {
        // Handle successful sync
        
        if (item.action === 'ADD_JOB' && serverResponse.newId) {
          // If a job was added, the server gave us a real ID.
          // We need to update the local 'jobs' store with this real ID
          await jobDataService.updateJob(item.payload.id, { id: serverResponse.newId });
          console.log(`Local job ID ${item.payload.id} updated to server ID ${serverResponse.newId}`);
        }
        
        // Final step: Delete the item from the local sync queue
        await db.syncQueue.delete(item.id);
        console.log(`Successfully synced and removed queue item ID: ${item.id}`);
      }
      
    } catch (error) {
      // If sync fails (e.g., real network error), stop the loop and wait for the next attempt
      console.error(`Sync failed for item ID ${item.id}. Stopping sync engine.`, error);
      break; 
    }
  }
  
  console.log("--- Sync Engine Finished ---");
  // After sync, notify the UI to refresh the job list
  // The fetchJobs in JobDataContext will handle this when called externally
  window.dispatchEvent(new CustomEvent('syncComplete')); 
};
