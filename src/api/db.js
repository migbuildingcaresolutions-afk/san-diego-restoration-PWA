// src/api/db.js (UPDATE db.version(1) to db.version(2))

import Dexie from 'dexie';

// Initialize the Dexie database instance
export const db = new Dexie('RestorationPWA_DB');

// CHANGE VERSION FROM 1 TO 2
db.version(2).stores({
  // Jobs store
  jobs: '++id, timestamp, status, clientName',
  
  // Clients store
  clients: '++id, name, email',
  
  // Sync Queue (for offline actions)
  syncQueue: '++id, action, timestamp', 
});

// IMPORTANT: Do NOT remove the old version(1) definition if you had existing data, 
// but since this is a new app, changing it directly is the easiest fix.
