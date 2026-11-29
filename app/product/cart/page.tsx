"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getProduct, type CartItem } from "../products";

export default function CartPage() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("noma-cart") || "[]") as CartItem[];
    setCart(saved);
    setLoaded(true);
  }, []);

  function updateCart(next: CartItem[]) {
    setCart(next);
    localStorage.setItem("noma-cart", JSON.stringify(next));
  }

  function changeQuantity(productId: number, change: number) {
    updateCart(cart
      .map((item) => item.productId === productId ? { ...item, quantity: item.quantity + change } : item)
      .filter((item) => item.quantity > 0));
  }

  const subtotal = cart.reduce((sum, item) => sum + (getProduct(item.productId)?.price || 0) * item.quantity, 0);
  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <section className="mx-auto max-w-[1380px] px-6 pb-24 pt-10 md:px-10">
      <div className="mb-10 flex items-end justify-between">
        <div>
          <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.16em] text-[#777c70]">Your selection</p>
          <h1 className="m-0 text-5xl font-medium tracking-[-0.06em] md:text-7xl">Cart <span className="text-[#788661]">({itemCount})</span></h1>
        </div>
      </div>

      {!loaded ? (
        <p className="text-sm text-[#777c70]">Loading your cart...</p>
      ) : cart.length === 0 ? (
        <div className="rounded-[28px] border border-black/10 bg-white/35 py-24 text-center">
          <p className="text-lg font-semibold">Your cart is empty</p>
          <Link href="/product" className="mt-4 inline-block rounded-full bg-[#171a15] px-5 py-3 text-xs font-semibold text-white">
            Explore the collection
          </Link>
        </div>
      ) : (
        <div className="grid gap-10 lg:grid-cols-[1fr_360px]">
          <div className="border-t border-black/10">
            {cart.map((item) => {
              const product = getProduct(item.productId);
              if (!product) return null;
              return (
                <article key={item.productId} className="grid grid-cols-[112px_1fr] gap-5 border-b border-black/10 py-5 md:grid-cols-[160px_1fr]">
                  <div className="grid aspect-square place-items-center rounded-2xl" style={{ background: `linear-gradient(145deg, ${product.color}88, #eceadf)` }}>
                    <span className="size-14 rounded-[42%_58%_55%_45%] shadow-[inset_-8px_-8px_12px_rgba(0,0,0,.16),10px_12px_16px_rgba(0,0,0,.12)]" style={{ background: `linear-gradient(145deg, #fff, ${product.color} 55%, ${product.accent})`, transform: product.shape === "chair" ? "rotateX(18deg) rotateY(-20deg) scale(.75)" : "rotate(-12deg)" }} />
                  </div>
                  <div className="flex flex-col justify-between py-1">
                    <div className="flex justify-between gap-4">
                      <div>
                        <p className="m-0 text-[10px] font-bold uppercase tracking-[0.12em] text-[#858978]">{product.category}</p>
                        <h2 className="mt-1 text-lg font-semibold">{product.name}</h2>
                      </div>
                      <p className="m-0 text-sm font-semibold">${(product.price * item.quantity).toLocaleString()}</p>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center rounded-full border border-black/10">
                        <button type="button" onClick={() => changeQuantity(item.productId, -1)} aria-label={`Decrease ${product.name} quantity`} className="size-9">−</button>
                        <span className="w-7 text-center text-xs">{item.quantity}</span>
                        <button type="button" onClick={() => changeQuantity(item.productId, 1)} aria-label={`Increase ${product.name} quantity`} className="size-9">+</button>
                      </div>
                      <button type="button" onClick={() => updateCart(cart.filter((cartItem) => cartItem.productId !== item.productId))} className="text-xs text-[#777c70] underline underline-offset-4">
                        Remove
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
          <aside className="h-fit rounded-[28px] border border-black/10 bg-white/45 p-6">
            <h2 className="mb-6 text-xl font-semibold">Summary</h2>
            <div className="space-y-3 border-b border-black/10 pb-5 text-sm">
              <div className="flex justify-between text-[#676b60]"><span>Subtotal</span><span>${subtotal.toLocaleString()}</span></div>
              <div className="flex justify-between text-[#676b60]"><span>Shipping</span><span>Complimentary</span></div>
            </div>
            <div className="flex justify-between py-5 text-lg font-semibold"><span>Total</span><span>${subtotal.toLocaleString()}</span></div>
            <Link href="/product/checkout" className="grid h-12 w-full place-items-center rounded-full bg-[#171a15] text-xs font-semibold text-white">
              Continue to checkout
            </Link>
          </aside>
        </div>
      )}
    </section>
  );
}
