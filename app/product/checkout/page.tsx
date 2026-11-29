"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { getProduct, type CartItem } from "../products";

export default function CheckoutPage() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [complete, setComplete] = useState(false);

  useEffect(() => {
    setCart(JSON.parse(localStorage.getItem("noma-cart") || "[]") as CartItem[]);
  }, []);

  const total = cart.reduce((sum, item) => sum + (getProduct(item.productId)?.price || 0) * item.quantity, 0);

  function submitOrder(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    localStorage.removeItem("noma-cart");
    setCart([]);
    setComplete(true);
  }

  if (complete) {
    return (
      <section className="mx-auto grid max-w-[1380px] place-items-center px-6 pb-24 pt-20 text-center">
        <div className="max-w-lg">
          <div className="mx-auto grid size-20 place-items-center rounded-full bg-[#d8ef78] text-3xl">✓</div>
          <p className="mt-7 text-[11px] font-bold uppercase tracking-[0.16em] text-[#777c70]">Order confirmed</p>
          <h1 className="mt-3 text-5xl font-medium tracking-[-0.06em] md:text-7xl">Thank you.</h1>
          <p className="mx-auto mt-5 max-w-md text-sm leading-7 text-[#686c60]">
            Your NOMA objects are being prepared. A confirmation has been sent to your email.
          </p>
          <Link href="/product" className="mt-7 inline-block rounded-full bg-[#171a15] px-6 py-3 text-xs font-semibold text-white">
            Return to collection
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-[1380px] px-6 pb-24 pt-10 md:px-10">
      <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.16em] text-[#777c70]">Secure checkout</p>
      <h1 className="mb-10 text-5xl font-medium tracking-[-0.06em] md:text-7xl">Checkout</h1>
      {cart.length === 0 ? (
        <div className="rounded-[28px] border border-black/10 bg-white/35 py-20 text-center">
          <p className="font-semibold">There are no items to check out.</p>
          <Link href="/product" className="mt-3 inline-block text-xs underline underline-offset-4">Browse collection</Link>
        </div>
      ) : (
        <form onSubmit={submitOrder} className="grid gap-10 lg:grid-cols-[1fr_360px]">
          <div className="space-y-8">
            <fieldset className="grid gap-4 rounded-[24px] border border-black/10 bg-white/35 p-5 md:p-6">
              <legend className="px-2 text-sm font-semibold">Contact</legend>
              <label className="grid gap-2 text-xs font-semibold text-[#65695f]">
                Email
                <input required type="email" name="email" className="h-12 rounded-xl border border-black/10 bg-white/50 px-4 font-normal outline-none focus:border-[#687950]" />
              </label>
            </fieldset>
            <fieldset className="grid gap-4 rounded-[24px] border border-black/10 bg-white/35 p-5 md:p-6">
              <legend className="px-2 text-sm font-semibold">Delivery address</legend>
              <div className="grid gap-4 md:grid-cols-2">
                <label className="grid gap-2 text-xs font-semibold text-[#65695f]">First name<input required name="firstName" className="h-12 rounded-xl border border-black/10 bg-white/50 px-4 font-normal outline-none" /></label>
                <label className="grid gap-2 text-xs font-semibold text-[#65695f]">Last name<input required name="lastName" className="h-12 rounded-xl border border-black/10 bg-white/50 px-4 font-normal outline-none" /></label>
              </div>
              <label className="grid gap-2 text-xs font-semibold text-[#65695f]">Address<input required name="address" className="h-12 rounded-xl border border-black/10 bg-white/50 px-4 font-normal outline-none" /></label>
              <div className="grid gap-4 md:grid-cols-2">
                <label className="grid gap-2 text-xs font-semibold text-[#65695f]">City<input required name="city" className="h-12 rounded-xl border border-black/10 bg-white/50 px-4 font-normal outline-none" /></label>
                <label className="grid gap-2 text-xs font-semibold text-[#65695f]">Postal code<input required name="postalCode" className="h-12 rounded-xl border border-black/10 bg-white/50 px-4 font-normal outline-none" /></label>
              </div>
            </fieldset>
            <fieldset className="grid gap-4 rounded-[24px] border border-black/10 bg-white/35 p-5 md:p-6">
              <legend className="px-2 text-sm font-semibold">Payment</legend>
              <label className="grid gap-2 text-xs font-semibold text-[#65695f]">Card number<input required inputMode="numeric" autoComplete="cc-number" placeholder="4242 4242 4242 4242" className="h-12 rounded-xl border border-black/10 bg-white/50 px-4 font-normal outline-none" /></label>
              <div className="grid gap-4 md:grid-cols-2">
                <label className="grid gap-2 text-xs font-semibold text-[#65695f]">Expiry<input required placeholder="MM / YY" className="h-12 rounded-xl border border-black/10 bg-white/50 px-4 font-normal outline-none" /></label>
                <label className="grid gap-2 text-xs font-semibold text-[#65695f]">CVC<input required inputMode="numeric" placeholder="123" className="h-12 rounded-xl border border-black/10 bg-white/50 px-4 font-normal outline-none" /></label>
              </div>
            </fieldset>
          </div>
          <aside className="h-fit rounded-[28px] border border-black/10 bg-white/45 p-6">
            <h2 className="mb-5 text-xl font-semibold">Order</h2>
            <div className="space-y-4 border-b border-black/10 pb-5">
              {cart.map((item) => {
                const product = getProduct(item.productId);
                return product ? (
                  <div key={item.productId} className="flex justify-between gap-4 text-sm">
                    <span className="text-[#65695f]">{product.name} × {item.quantity}</span>
                    <span className="font-semibold">${(product.price * item.quantity).toLocaleString()}</span>
                  </div>
                ) : null;
              })}
            </div>
            <div className="flex justify-between py-5 text-lg font-semibold"><span>Total</span><span>${total.toLocaleString()}</span></div>
            <button type="submit" className="h-12 w-full rounded-full bg-[#171a15] text-xs font-semibold text-white">Place demo order</button>
          </aside>
        </form>
      )}
    </section>
  );
}
