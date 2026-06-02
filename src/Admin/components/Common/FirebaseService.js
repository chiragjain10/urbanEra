import { 
  db 
} from "../../../Firebase";
import { 
  collection, 
  getDocs, 
  getDoc, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc, 
  query, 
  orderBy,
  setDoc
} from "firebase/firestore";

export const COLLECTIONS = {
  TEAM_MEMBERS: "team",
  FLOOR_PLANS: "floor_plans",
  EXTERIORS: "exteriorDesigns",
  INTERIOR_DESIGNS: "interiorDesigns",
  PROJECTS: "projects",
  ABOUT_US: "aboutUs",
  BLOGS: "blogs",
  WEBSITE_CONTENT: "websiteContent"
};

export const getAllDocuments = async (collectionName) => {
  const querySnapshot = await getDocs(query(collection(db, collectionName), orderBy("createdAt", "desc")));
  return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};

export const getDocumentById = async (collectionName, id) => {
  const docRef = doc(db, collectionName, id);
  const docSnap = await getDoc(docRef);
  if (docSnap.exists()) {
    return { id: docSnap.id, ...docSnap.data() };
  }
  return null;
};

export const createDocument = async (collectionName, data) => {
  const docRef = await addDoc(collection(db, collectionName), {
    ...data,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  });
  return docRef.id;
};

export const updateDocument = async (collectionName, id, data) => {
  const docRef = doc(db, collectionName, id);
  await updateDoc(docRef, {
    ...data,
    updatedAt: new Date().toISOString(),
  });
};

export const deleteDocument = async (collectionName, id) => {
  const docRef = doc(db, collectionName, id);
  await deleteDoc(docRef);
};

// Special case for About Us (single record in websiteContent collection)
export const getAboutUs = async () => {
  const docRef = doc(db, COLLECTIONS.WEBSITE_CONTENT, "aboutUs");
  const docSnap = await getDoc(docRef);
  if (docSnap.exists()) {
    return docSnap.data();
  }
  return null;
};

export const updateAboutUs = async (data) => {
  const docRef = doc(db, COLLECTIONS.WEBSITE_CONTENT, "aboutUs");
  await setDoc(docRef, {
    ...data,
    updatedAt: new Date().toISOString(),
  }, { merge: true });
};
