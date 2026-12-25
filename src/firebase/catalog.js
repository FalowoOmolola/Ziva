import { collection, doc, getDoc, getDocs } from 'firebase/firestore'
import { db } from './firebase.js'

export async function fetchProducts() {
  const snapshot = await getDocs(collection(db, 'products'))
  return snapshot.docs
    .map((item) => {
      const raw = item.data()
      return {
        id: item.id,
        name: raw.name || raw.brand || 'Ziva Petstore',
        detail: raw.detail || raw.title || raw.productName || 'Pet essential',
        price: Number(raw.price || 0),
        image: raw.image || raw.imageUrl || '',
        tag: raw.tag || 'ZIVA PICK',
        description: raw.description || '',
        active: raw.active !== false,
      }
    })
    .filter((product) => product.active)
}

export async function fetchProduct(productId) {
  const snapshot = await getDoc(doc(db, 'products', productId))
  if (!snapshot.exists() || snapshot.data().active === false) return null
  const raw = snapshot.data()
  return { id: snapshot.id, name: raw.name || raw.brand || 'Ziva Petstore', detail: raw.detail || raw.title || raw.productName || 'Pet essential', price: Number(raw.price || 0), image: raw.image || raw.imageUrl || '', tag: raw.tag || 'ZIVA PICK', description: raw.description || '' }
}
