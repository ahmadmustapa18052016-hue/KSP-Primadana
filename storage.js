// Membuka atau membuat database lokal bernama 'PrimadanaDB'
const dbName = "PrimadanaDB";
const storeName = "UnitDataStore";

export function initDB() {
    return new Promise((resolve, reject) => {
        const request = indexedDB.open(dbName, 1);

        request.onupgradeneeded = (event) => {
            const db = event.target.result;
            if (!db.objectStoreNames.contains(storeName)) {
                db.createObjectStore(storeName, { keyPath: "id" });
            }
        };

        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
    });
}

export async function saveData(id, data) {
    const db = await initDB();
    const tx = db.transaction(storeName, "readwrite");
    tx.objectStore(storeName).put({ id: id, data: data });
    return tx.complete;
}

export async function getData(id) {
    const db = await initDB();
    return new Promise((resolve, reject) => {
        const tx = db.transaction(storeName, "readonly");
        const request = tx.objectStore(storeName).get(id);
        request.onsuccess = () => resolve(request.result ? request.result.data : null);
        request.onerror = () => reject(request.error);
    });
}
