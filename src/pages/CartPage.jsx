import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { auth } from '../firebase/firebase.js'
import { readCart, saveCart } from '../data.js'
import { whatsappDigits, whatsappLink } from '../utils/whatsapp.js'

const adminNumber = import.meta.env.VITE_ADMIN_WHATSAPP || ''
const money = new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN', maximumFractionDigits: 0 })

export default function CartPage() {
  const [cart, setCart] = useState(readCart)

  useEffect(() => {
    const sync = () => setCart(readCart())
    window.addEventListener('ziva-cart-change', sync)
    window.addEventListener('storage', sync)
    return () => {
      window.removeEventListener('ziva-cart-change', sync)
      window.removeEventListener('storage', sync)
    }
  }, [])

  function update(id, quantity) {
    const next = quantity > 0
      ? cart.map(item => item.id === id ? { ...item, quantity } : item).filter(item => item.quantity > 0)
      : cart.filter(item => item.id !== id)
    saveCart(next)
    setCart(next)
  }

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const customer = auth.currentUser?.displayName || auth.currentUser?.email?.split('@')[0] || 'Guest User'
  const orderLines = cart.map(item => `- ${item.detail} (x${item.quantity}) - ${money.format(item.price * item.quantity)}`).join('\n')
  const orderMessage = `New Order Inquiry - Ziva Petstore\nCustomer: ${customer}\nMy Bag:\n${orderLines}\nTotal Amount: ${money.format(total)}\n\nHello Ziva! I've finished picking my items. Please send me your account details so I can complete my payment.`
  const checkoutLink = whatsappLink(adminNumber, orderMessage)
  const validAdminNumber = whatsappDigits(adminNumber).length >= 8

  return <section className="px-4 py-9 md:px-6 md:py-12">
    <h1 className="mb-8 font-serif text-3xl italic md:text-4xl">Shopping Bag</h1>
    {!cart.length ? <div className="rounded-3xl border border-[#ebe6dc] bg-white px-5 py-12 text-center shadow-sm"><span className="text-4xl text-[#a47b62]">&#9825;</span><h2 className="font-serif text-xl">Your cart is taking a nap.</h2><p className="text-xs text-[#77786b]">Find something lovely for your favorite companion.</p><Link className="mt-3 inline-block rounded bg-[#344333] px-4 py-3 text-xs text-white no-underline" to="/shop">Explore the shop &rarr;</Link></div> : <div className="grid items-start gap-6 md:grid-cols-[minmax(0,2fr)_minmax(300px,.9fr)] md:gap-10">
      <div className="space-y-4">{cart.map(item => <article key={item.id} className="flex flex-wrap items-center gap-4 rounded-3xl border border-[#eeeae4] bg-white p-4 shadow-sm md:gap-6 md:p-6"><img className="h-20 w-20 rounded-2xl bg-[#f4f1e9] object-cover md:h-24 md:w-24" src={item.image} alt={item.detail}/><div className="min-w-28 flex-1"><h2 className="font-medium text-[#293323]">{item.detail}</h2><small className="mt-1 block text-[#858274]">{item.name}</small><strong className="mt-2 block text-sm text-[#b6922e]">{money.format(item.price)}</strong></div><div className="ml-auto flex items-center gap-1 rounded-full bg-[#f8f7f4] p-1"><button aria-label={`Decrease ${item.detail} quantity`} className="grid h-8 w-8 place-items-center rounded-full hover:bg-white" onClick={() => update(item.id, item.quantity - 1)}>&minus;</button><span className="min-w-7 text-center text-sm font-semibold">{item.quantity}</span><button aria-label={`Increase ${item.detail} quantity`} className="grid h-8 w-8 place-items-center rounded-full hover:bg-white" onClick={() => update(item.id, item.quantity + 1)}>+</button></div><button className="basis-full text-right text-xs text-[#9a6e5c] md:basis-auto" onClick={() => update(item.id, 0)}>Remove</button></article>)}</div>
      <aside className="rounded-3xl border border-[#eeeae4] bg-white p-6 shadow-sm md:p-8"><h2 className="font-serif text-2xl">Summary</h2><p className="mt-7 flex justify-between border-b border-[#eeeae4] pb-5 text-sm text-[#5d6677]"><span>Subtotal</span><strong>{money.format(total)}</strong></p><p className="flex justify-between py-5 text-lg font-bold text-[#171717]"><span>Total</span><strong className="text-[#c49b24]">{money.format(total)}</strong></p>
        {validAdminNumber ? <a className="mt-3 flex w-full items-center justify-center gap-2 rounded-full bg-[#20c96b] px-5 py-4 text-sm font-bold text-white no-underline shadow-lg transition hover:-translate-y-0.5 hover:bg-[#17b95e] hover:shadow-xl" href={checkoutLink} target="_blank" rel="noreferrer"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5"><path strokeLinecap="round" strokeLinejoin="round" d="M20 11.5a8.3 8.3 0 0 1-12.3 7.2L4 20l1.3-3.6A8.3 8.3 0 1 1 20 11.5Z"/><path strokeLinecap="round" d="M8.4 8.2c.4 2.6 2 4.3 4.9 5.4"/></svg>Order via WhatsApp</a> : <div className="mt-3 rounded-xl bg-[#f8f7f4] p-4 text-xs leading-relaxed text-[#77786b]">WhatsApp ordering is being set up. The store owner needs to add its number as <code>VITE_ADMIN_WHATSAPP</code>.</div>}
        <p className="mt-5 text-center text-[10px] uppercase leading-relaxed tracking-widest text-[#929caf]">You will confirm delivery and payment details in WhatsApp</p>
      </aside>
    </div>}
  </section>
}
