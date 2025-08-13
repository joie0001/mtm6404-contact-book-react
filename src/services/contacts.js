import { collection, getDocs, doc, getDoc, addDoc, updateDoc, deleteDoc, query, orderBy, serverTimestamp } from 'firebase/firestore'
import { db } from '../db'

const CONTACTS_COLLECTION = 'contacts'

export async function fetchAllContacts() {
  const contactsQuery = query(collection(db, CONTACTS_COLLECTION), orderBy('lastName', 'asc'))
  const snapshot = await getDocs(contactsQuery)
  return snapshot.docs.map((d) => ({ id: d.id, ...d.data() }))
}

export async function fetchContactById(contactId) {
  const ref = doc(db, CONTACTS_COLLECTION, contactId)
  const snap = await getDoc(ref)
  if (!snap.exists()) return null
  return { id: snap.id, ...snap.data() }
}

export async function createContact(contactData) {
  const cleaned = sanitizeContact(contactData)
  const ref = await addDoc(collection(db, CONTACTS_COLLECTION), {
    ...cleaned,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  })
  const created = await getDoc(ref)
  return { id: ref.id, ...created.data() }
}

export async function updateContact(contactId, contactData) {
  const ref = doc(db, CONTACTS_COLLECTION, contactId)
  const cleaned = sanitizeContact(contactData)
  await updateDoc(ref, { ...cleaned, updatedAt: serverTimestamp() })
  const updated = await getDoc(ref)
  return { id: updated.id, ...updated.data() }
}

export async function deleteContactById(contactId) {
  await deleteDoc(doc(db, CONTACTS_COLLECTION, contactId))
}

function sanitizeContact(data) {
  const firstName = (data.firstName || '').trim()
  const lastName = (data.lastName || '').trim()
  const email = (data.email || '').trim()
  const phone = (data.phone || '').trim()
  const notes = (data.notes || '').trim()

  return {
    firstName,
    lastName,
    email,
    ...(phone ? { phone } : {}),
    ...(notes ? { notes } : {}),
  }
}