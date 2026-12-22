export type Product = {
  id: string
  name: string
  cents: number
  soldOut: boolean
  backorder?: boolean
  image?: string
}

export type Catalog = { name: string; items: Product[]; url?: string }

export const sample: Catalog = {
  name: "Daytrail",
  items: [
    { id: "mug", name: "Travel mug", cents: 2400, soldOut: false },
    { id: "gift", name: "Gift card", cents: 1000, soldOut: false },
  ],
}

export function dollars(cents: number) {
  return (cents / 100).toLocaleString("en-US", { style: "currency", currency: "USD" })
}

export async function readShop(shopId: string, signal: AbortSignal): Promise<Catalog> {
  if (!/^shop_[0-9A-HJKMNP-TV-Z]{26}$/.test(shopId)) throw new Error()
  const response = await fetch("https://api.withflintpay.com/v1/shops/" + shopId + "/public", {
    cache: "no-store", credentials: "omit", redirect: "error", signal,
  })
  if (!response.ok || response.headers.get("Flint-Mode") !== "test") throw new Error()
  const { data: { shop, listings } } = await response.json()
  if (shop.status !== "active" || shop.shop_id !== shopId ||
      typeof shop.name !== "string" || !Array.isArray(listings)) throw new Error()
  // The shop's page ends in its ID or in a name such as moonrise-bakery, with nothing after it.
  const { href, hostname, pathname } = new URL(shop.url)
  const place = pathname.slice("/shop/".length)
  const named = place.length >= 3 && place.length <= 40 && /^[a-z0-9]+(-[a-z0-9]+)*$/.test(place)
  if (href !== "https://" + hostname + "/shop/" + place || (place !== shopId && !named)) throw new Error()
  if (shop.currency !== "USD" && !(shop.currency === null && listings.length === 0)) throw new Error()

  // Return display fields only. Never persist the response or its checkout context.
  const items = listings.map(item => {
    const { shop_listing_id: id, name, is_sold_out: soldOut, price_range: range } = item
    const min = range.min_unit_price_money
    const max = range.max_unit_price_money
    if (typeof id !== "string" || !/^shl_[0-9A-HJKMNP-TV-Z]{26}$/.test(id) ||
        typeof name !== "string" || !name.trim() || typeof soldOut !== "boolean" ||
        item.sale_price_range || min.currency !== "USD" || max.currency !== "USD" ||
        !Number.isSafeInteger(min.amount) || min.amount < 0 || min.amount !== max.amount)
      throw new Error()
    return {
      id, name, soldOut, cents: min.amount,
      backorder: item.inventory_availability?.status === "backorder",
      image: typeof item.image?.url === "string" && item.image.url.startsWith("https://")
        ? item.image.url : undefined,
    }
  })
  return { name: shop.name, url: href, items }
}
