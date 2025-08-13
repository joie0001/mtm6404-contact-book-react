// src/services/contacts.js
import {
  collection, addDoc, doc, updateDoc, deleteDoc,
  query, orderBy, onSnapshot, getDoc          // ⬅ add getDoc
} from "firebase/firestore";
import db from "../db";

const contactsCol = collection(db, "contacts");

// Live list sorted by last name (your field: "lastname")
export function watchContacts(callback) {
  const q = query(contactsCol, orderBy("lastname"));
  return onSnapshot(q, (snapshot) => {
    const list = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
    callback(list);
  });
}

// Read ONE
export async function getContact(id) {
  const snap = await getDoc(doc(db, "contacts", id));
  return snap.exists() ? { id: snap.id, ...snap.data() } : null;
}

// CREATE — return the new id
export async function addContact(data) {
  const ref = await addDoc(contactsCol, data);
  return ref.id;
}

// UPDATE
export async function updateContact(id, data) {
  const ref = doc(db, "contacts", id);
  await updateDoc(ref, data);
}

// DELETE
export async function deleteContact(id) {
  const ref = doc(db, "contacts", id);
  await deleteDoc(ref);
}

