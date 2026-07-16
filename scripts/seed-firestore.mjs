/**
 * Seeds Firestore products collection from firebase/seed-products.json
 *
 * Setup (one time):
 * 1. Firebase Console → Project Settings → Service Accounts
 * 2. "Generate new private key" → save as firebase/service-account.json
 * 3. Run: npm run seed:firestore
 */

import { readFileSync, existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import { initializeApp, cert } from 'firebase-admin/app'
import { getFirestore } from 'firebase-admin/firestore'

const __dirname = dirname(fileURLToPath(import.meta.url))
const root = join(__dirname, '..')
const keyPath = join(root, 'firebase/service-account.json')
const productsPath = join(root, 'firebase/seed-products.json')

if (!existsSync(keyPath)) {
  console.error(`
Missing firebase/service-account.json

Download it from:
  https://console.firebase.google.com/project/farmersmarket-1fa3a/settings/serviceaccounts/adminsdk

Click "Generate new private key" and save the file as:
  firebase/service-account.json

Then run: npm run seed:firestore
`)
  process.exit(1)
}

const serviceAccount = JSON.parse(readFileSync(keyPath, 'utf8'))
const products = JSON.parse(readFileSync(productsPath, 'utf8'))

initializeApp({ credential: cert(serviceAccount) })
const db = getFirestore()

console.log(`Seeding ${products.length} products to Firestore...`)

const batch = db.batch()
for (const product of products) {
  const { id, ...data } = product
  batch.set(db.collection('products').doc(id), data)
}

await batch.commit()
console.log('Done! Products seeded successfully.')
