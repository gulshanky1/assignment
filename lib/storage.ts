// lib/storage.ts
import createWebStorage from 'redux-persist/lib/storage/createWebStorage';

const createNoopStorage = () => ({
  getItem(_key: string) { return Promise.resolve(null); },
  setItem(_key: string, value: string) { return Promise.resolve(value); },
  removeItem(_key: string) { return Promise.resolve(); },
});

const storage = typeof window !== 'undefined'
  ? createWebStorage('local') // localStorage only in browser
  : createNoopStorage();       

export default storage;