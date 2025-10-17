// queue.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-app.js";
import { getDatabase, ref, get, set, onValue } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-database.js";
import { firebaseConfig } from "./firebase-config.js";

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);
const queueRef = ref(db, "queue");

export async function getQueue() {
  const snap = await get(queueRef);
  return snap.exists() ? snap.val() : [];
}

export async function addUser(name) {
  let list = await getQueue();
  if (!list.includes(name)) list.push(name);
  await set(queueRef, list);
}

export async function removeUser(name) {
  let list = await getQueue();
  list = list.filter(u => u.toLowerCase() !== name.toLowerCase());
  await set(queueRef, list);
}

export async function nextUser() {
  let list = await getQueue();
  list.shift();
  await set(queueRef, list);
}

export async function resetQueue() {
  await set(queueRef, []);
}

export function subscribe(callback) {
  onValue(queueRef, snap => callback(snap.val() || []));
}
