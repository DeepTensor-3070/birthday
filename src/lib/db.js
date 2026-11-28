// IndexedDB helper via idb package
import { openDB } from 'idb';

let _db = null;

export function initDB() {
  if (!_db) {
    _db = openDB('himmo-birthday-db', 1, {
      upgrade(db) {
        if (!db.objectStoreNames.contains('images'))
          db.createObjectStore('images', { keyPath: 'id' });
        if (!db.objectStoreNames.contains('content'))
          db.createObjectStore('content', { keyPath: 'id' });
      },
    });
  }
  return _db;
}

export async function saveImage(id, dataUrl) {
  const db = await initDB();
  await db.put('images', { id, dataUrl });
}

export async function getImage(id) {
  const db = await initDB();
  const record = await db.get('images', id);
  return record?.dataUrl ?? null;
}

export async function removeImage(id) {
  const db = await initDB();
  await db.delete('images', id);
}

export async function saveContent(id, value) {
  const db = await initDB();
  await db.put('content', { id, value });
}

export async function getContent(id) {
  const db = await initDB();
  const record = await db.get('content', id);
  return record?.value ?? null;
}
