import { useEffect, useReducer, useRef, useState } from "react"
import { dollars, readShop, sample, type Catalog } from "./catalog"
import PreviewArt from "./PreviewArt"
import "./shop.css"

// Enter a public Flint sandbox Shop ID here. Leave it empty for the local preview.
const shopId: string = ""

export default function Shop() {
  const demo = shopId === ""
  const [catalog, setCatalog] = useState<Catalog | undefined>(demo ? sample : undefined)
  const [failed, setFailed] = useState(false)
  const [attempt, retry] = useReducer((n: number) => n + 1, 0)
  const [cart, setCart] = useState<string[]>([])
  const dialog = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    if (demo) return
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), 15000)
    let mounted = true
    readShop(shopId, controller.signal)
      .then(result => { if (mounted) setCatalog(result) })
      .catch(() => { if (mounted) setFailed(true) })
      .finally(() => clearTimeout(timer))
    return () => {
      mounted = false
      clearTimeout(timer)
      controller.abort()
    }
  }, [demo, attempt])

  // The sample cart never crosses into the sandbox. Flint hosts the real cart.
  const lines = sample.items.map(item => ({
    ...item, quantity: cart.filter(id => id === item.id).length,
  })).filter(item => item.quantity)
  const subtotal = lines.reduce((sum, item) => sum + item.cents * item.quantity, 0)

  return <main className="daytrail">
    {failed ? <section role="alert">
      <p>Couldn't load the test shop. Check the connection, shop ID and USD prices.</p>
      <button type="button" onClick={() => { setFailed(false); retry() }}>Try again</button>
    </section> : !catalog ? <p role="status">Loading shop…</p>
    : !catalog.items.length ? <p>No products available. Check back later.</p>
    : <>
      <header>
        <h1>{catalog.name}</h1>
        {catalog.url ? <a target="_top" href={catalog.url + "/cart"}>View cart</a>
          : <button type="button" onClick={() => dialog.current?.showModal()}>View cart ({cart.length})</button>}
      </header>
      <p className="mode">{demo ? "Local preview" : "Test shop"}</p>
      <section className="shelf" aria-label="Products">
        {catalog.items.map(item => <article key={item.id}>
          {demo ? <PreviewArt id={item.id} /> : item.image &&
            <img src={item.image} alt="" loading="lazy" referrerPolicy="no-referrer" />}
          <div className="line">
            <h2>{item.name}</h2>
            <strong>{dollars(item.cents)}</strong>
          </div>
          {item.soldOut ? <p>Sold out</p> : catalog.url
            ? <a href={catalog.url + "/p/" + item.id} target="_top"
                aria-label={(item.backorder ? "View on backorder" : "View product") + " for " + item.name}>
                {item.backorder ? "View on backorder" : "View product"} ↗
              </a>
            : <button type="button" aria-label={"Add " + item.name + " to sample cart"}
                onClick={() => { setCart(previous => [...previous, item.id]); dialog.current?.showModal() }}>
                Add to sample cart
              </button>}
        </article>)}
      </section>
      {demo && <>
        <p>Try the cart with sample items. No orders or payments are created.</p>
        <dialog ref={dialog} aria-label="Sample cart">
          <div className="line">
            <h2>Sample cart</h2>
            <button type="button" onClick={() => dialog.current?.close()}>Close</button>
          </div>
          {lines.length === 0 && <p>Your cart is empty. Choose a product to try it.</p>}
          {lines.map(item => <div className="line" key={item.id}>
            <span>{item.quantity} × {item.name}</span>
            <span>{dollars(item.quantity * item.cents)}</span>
            <button type="button" aria-label={"Remove " + item.name}
              onClick={() => setCart(previous => previous.filter(id => id !== item.id))}>Remove</button>
          </div>)}
          <div className="line" role="status">Subtotal <strong>{dollars(subtotal)}</strong></div>
          <p>This cart clears on reload. Shipping and tax are excluded.</p>
        </dialog>
      </>}
    </>}
  </main>
}
