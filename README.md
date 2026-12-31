# Sell physical products with Lovable and Flint Pay

Use a [ready-to-paste Lovable prompt](PROMPT.txt) or start from the working React shop. Try a travel mug and a gift card in the sample cart. Connect a Flint sandbox to show your own products and send buyers to Flint's hosted cart and checkout.

Already selling with Stripe? Keep your existing Stripe payment links while you try a new shop page. This starter reads a separate Flint catalog. It doesn't import Stripe products, call Stripe or use Lovable's built-in payments.

[Sign up for Flint Pay](https://app.withflintpay.com/sign-up?ref=github-lovable-ecommerce-starter) · [Shop setup](https://developers.withflintpay.com/docs/guides/shops?ref=github-lovable-ecommerce-starter#create-a-shop-in-the-dashboard) · [All examples](https://github.com/flint-pay/examples)

![Daytrail sample storefront with a $24 travel mug, a $10 gift card and buttons to add each to a sample cart](docs/preview.png)

## Try the shop on your computer

Use Node.js 24 or later and npm. In the repository root, run

```sh
npm ci
npm run dev
```

Open the local URL Vite prints. Add a mug, close the cart, then add a gift card. The subtotal should be $34 before shipping and tax. Remove the mug to leave $10. Reload to clear the cart. The fictional Daytrail store needs no account or keys and makes no shop requests.

## Add a shop to a Lovable project

1. Open the project in Lovable and leave built-in payments off for this shop. Paste [PROMPT.txt](PROMPT.txt) into the chat. It asks for a new `/shop` page in your site's style, starting with local samples. Keep API keys, customer details and gift card codes out of the chat.
2. Check the preview on a phone and a desktop. Confirm the subtotal above and verify that your existing Stripe links still work. Generated code can vary. Review its data requests and test-mode checks before using your catalog.
3. To use the exact implementation here, copy [Shop.tsx](Shop.tsx), [catalog.ts](catalog.ts), [PreviewArt.tsx](PreviewArt.tsx) and [shop.css](shop.css) into one folder in your React project. Render `<Shop />` on your shop route. [main.tsx](main.tsx) shows how the standalone preview loads it.

## Use your products and a hosted cart

1. In a [Flint sandbox](https://developers.withflintpay.com/docs/guides/sandboxes?ref=github-lovable-ecommerce-starter), create a $24 physical mug and a $10 gift card. Set up stock, a shipping location and delivery for the mug. Add the products to an active USD shop at fixed prices. Add your own photos in Flint to replace the sample illustrations.
2. Copy the public **Shop ID** from **Shops**. In [Shop.tsx](Shop.tsx), fill in the empty quotes in `const shopId: string = ""`. For generated code, set the equivalent public ID in your project.
3. Open Preview in its own tab. Confirm **Test shop**, the two prices and separate product links. **View cart** opens the hosted cart. Sample items never transfer to Flint.

The [public shop read](https://developers.withflintpay.com/docs/guides/shops?ref=github-lovable-ecommerce-starter#read-the-shop) reserves no inventory. Flint handles options, shipping, gift card redemption and payment on its hosted pages. The sample cart has no checkout. The sandbox uses hosted links exclusively. A missing or live `Flint-Mode` header, inactive shop, unexpected checkout address, variable price or sale price hides all links. Check the shop settings and select **Try again**.

This starter accepts only test shops. Before your first live Flint payment, you can [connect an eligible US Stripe account](https://developers.withflintpay.com/docs/guides/migrating-from-stripe?ref=github-lovable-ecommerce-starter#keep-your-stripe-account). [Flint fees](https://withflintpay.com/pricing?ref=github-lovable-ecommerce-starter#own-stripe) apply in addition to Stripe fees. Review [going live](https://developers.withflintpay.com/docs/guides/going-live?ref=github-lovable-ecommerce-starter) separately.

## Check your changes

After `npm ci`, install the test browser once and run the checks.

```sh
npx playwright install chromium
npm run check
```

These checks run TypeScript, isolated Chromium tests and a Vite build. Tests cover the sample cart, mobile width, product and cart URLs, sold-out items, rejected responses and retry. They test the included React app. Review any newly generated Lovable code separately.

## More examples

Try the [Framer component](https://github.com/flint-pay/framer-ecommerce), [Webflow embed](https://github.com/flint-pay/webflow-ecommerce) or [Next.js starter with a cart on your site](https://github.com/flint-pay/nextjs-ecommerce-starter).

[MIT license](LICENSE)
