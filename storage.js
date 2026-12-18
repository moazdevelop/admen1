const DB_NAME = "MexmoazMediaDB";
const DB_VERSION = 2;
const STORE_NAME = "posts";

function openDB() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = (e) => {
      const db = e.target.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: "id", autoIncrement: true });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function addPostToDB(post) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, "readwrite");
    tx.objectStore(STORE_NAME).add({
      ...post,
      pinned: Boolean(post.pinned),
      pinnedAt: post.pinned ? Date.now() : null,
      createdAt: Date.now()
    });
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

async function getAllPostsFromDB() {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, "readonly");
    const req = tx.objectStore(STORE_NAME).getAll();
    req.onsuccess = () => {
      const posts = req.result || [];
      posts.sort((a, b) => {
        const aPinned = Boolean(a.pinned);
        const bPinned = Boolean(b.pinned);
        if (aPinned !== bPinned) return bPinned - aPinned;
        if (aPinned && bPinned) return (b.pinnedAt || 0) - (a.pinnedAt || 0);
        return (b.createdAt || 0) - (a.createdAt || 0);
      });
      resolve(posts);
    };
    req.onerror = () => reject(req.error);
  });
}

async function togglePinPostInDB(id) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, "readwrite");
    const store = tx.objectStore(STORE_NAME);
    const getReq = store.get(id);

    getReq.onsuccess = () => {
      const post = getReq.result;
      if (!post) {
        resolve(null);
        return;
      }
      const nextPinned = !Boolean(post.pinned);
      const updated = {
        ...post,
        pinned: nextPinned,
        pinnedAt: nextPinned ? Date.now() : null
      };
      store.put(updated);
      tx.oncomplete = () => resolve(updated);
    };

    getReq.onerror = () => reject(getReq.error);
    tx.onerror = () => reject(tx.error);
  });
}

async function deletePostFromDB(id) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, "readwrite");
    tx.objectStore(STORE_NAME).delete(id);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}