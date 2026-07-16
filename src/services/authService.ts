import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth'
import { doc, getDoc, serverTimestamp, setDoc } from 'firebase/firestore'
import { getFirebaseAuth, getFirebaseDb, isFirebaseConfigured } from '../lib/firebase'

const googleProvider = new GoogleAuthProvider()

async function ensureUserProfile(user: User): Promise<void> {
  const userRef = doc(getFirebaseDb(), 'users', user.uid)
  const snapshot = await getDoc(userRef)
  if (snapshot.exists()) return

  await setDoc(userRef, {
    email: user.email ?? '',
    displayName: user.displayName ?? '',
    photoURL: user.photoURL ?? '',
    provider: user.providerData[0]?.providerId ?? 'unknown',
    createdAt: serverTimestamp(),
  })
}

export async function signUp(email: string, password: string, displayName: string): Promise<User> {
  if (!isFirebaseConfigured()) {
    throw new Error('Firebase is not configured')
  }

  const auth = getFirebaseAuth()
  const credential = await createUserWithEmailAndPassword(auth, email, password)

  await setDoc(doc(getFirebaseDb(), 'users', credential.user.uid), {
    email,
    displayName,
    provider: 'password',
    createdAt: serverTimestamp(),
  })

  return credential.user
}

export async function signIn(email: string, password: string): Promise<User> {
  if (!isFirebaseConfigured()) {
    throw new Error('Firebase is not configured')
  }

  const credential = await signInWithEmailAndPassword(getFirebaseAuth(), email, password)
  return credential.user
}

export async function signInWithGoogle(): Promise<User> {
  if (!isFirebaseConfigured()) {
    throw new Error('Firebase is not configured')
  }

  const credential = await signInWithPopup(getFirebaseAuth(), googleProvider)
  await ensureUserProfile(credential.user)
  return credential.user
}

export async function logOut(): Promise<void> {
  if (!isFirebaseConfigured()) return
  await signOut(getFirebaseAuth())
}

export function subscribeToAuth(callback: (user: User | null) => void): () => void {
  if (!isFirebaseConfigured()) {
    callback(null)
    return () => {}
  }

  return onAuthStateChanged(getFirebaseAuth(), callback)
}

export function getCurrentUser(): User | null {
  if (!isFirebaseConfigured()) return null
  return getFirebaseAuth().currentUser
}
