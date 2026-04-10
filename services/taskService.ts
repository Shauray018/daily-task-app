import {
  collection, addDoc, updateDoc, deleteDoc,
  doc, query, where, onSnapshot, serverTimestamp,
} from 'firebase/firestore';
import { db } from './firebase';
import { Task } from '../types';
import { useTaskStore } from '../store/taskStore';

const COLLECTION = 'tasks';

export const subscribeTasks = (userId: string) => {
  const { setTasks, setLoading } = useTaskStore.getState();
  setLoading(true);
  const q = query(collection(db, COLLECTION), where('userId', '==', userId));
  return onSnapshot(q, (snap) => {
    const tasks: Task[] = snap.docs.map((d) => ({ id: d.id, ...d.data() } as Task));
    setTasks(tasks);
    setLoading(false);
  });
};

export const createTask = async (task: Omit<Task, 'id' | 'createdAt'>) => {
  await addDoc(collection(db, COLLECTION), {
    ...task,
    createdAt: new Date().toISOString(),
  });
};

export const updateTask = async (id: string, data: Partial<Task>) => {
  await updateDoc(doc(db, COLLECTION, id), data);
};

export const deleteTask = async (id: string) => {
  await deleteDoc(doc(db, COLLECTION, id));
};