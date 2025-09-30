interface StoredData {
  id?: number;
  timestamp?: number;
  [key: string]: unknown;
}

export class OfflineStorage {
  private dbName = 'MiPWADB';
  private version = 1;
  private db: IDBDatabase | null = null;

  async init(): Promise<void> {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(this.dbName, this.version);

      request.onerror = () => reject(request.error);
      request.onsuccess = () => {
        this.db = request.result;
        resolve();
      };

      request.onupgradeneeded = (event) => {
        const db = (event.target as IDBOpenDBRequest).result;
        
        // Crear almacén para datos generales
        if (!db.objectStoreNames.contains('data')) {
          const dataStore = db.createObjectStore('data', { keyPath: 'id', autoIncrement: true });
          dataStore.createIndex('timestamp', 'timestamp', { unique: false });
        }

        // Crear almacén para datos offline pendientes de sincronización
        if (!db.objectStoreNames.contains('pendingSync')) {
          db.createObjectStore('pendingSync', { keyPath: 'id', autoIncrement: true });
        }
      };
    });
  }

  async saveData(storeName: string, data: StoredData): Promise<void> {
    if (!this.db) await this.init();
    
    return new Promise((resolve, reject) => {
      const transaction = this.db!.transaction([storeName], 'readwrite');
      const store = transaction.objectStore(storeName);
      const request = store.add({ ...data, timestamp: Date.now() });

      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
    });
  }

  async getData(storeName: string, limit?: number): Promise<StoredData[]> {
    if (!this.db) await this.init();

    return new Promise((resolve, reject) => {
      const transaction = this.db!.transaction([storeName], 'readonly');
      const store = transaction.objectStore(storeName);
      const request = store.getAll();

      request.onsuccess = () => {
        const result = request.result;
        resolve(limit ? result.slice(-limit) : result);
      };
      request.onerror = () => reject(request.error);
    });
  }

  async clearStore(storeName: string): Promise<void> {
    if (!this.db) await this.init();

    return new Promise((resolve, reject) => {
      const transaction = this.db!.transaction([storeName], 'readwrite');
      const store = transaction.objectStore(storeName);
      const request = store.clear();

      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
    });
  }

  // Guardar datos para sincronizar cuando esté online
  async addToSyncQueue(data: StoredData): Promise<void> {
    return this.saveData('pendingSync', data);
  }

  // Obtener datos pendientes de sincronización
  async getSyncQueue(): Promise<StoredData[]> {
    return this.getData('pendingSync');
  }

  // Limpiar cola de sincronización
  async clearSyncQueue(): Promise<void> {
    return this.clearStore('pendingSync');
  }
}

export const offlineStorage = new OfflineStorage();