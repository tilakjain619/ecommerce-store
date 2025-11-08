"use client";
import React, { useEffect, useState } from 'react';

import heroImg from '../assets/banner-13.png.png';
import cardImg1 from '../assets/group-9-18-4-jpg-1.png';
import cardImg2 from '../assets/group-8-18-3-jpg-1.png';
import cardImg3 from '../assets/group-7-18-2-jpg-1.png';
import cardImg4 from '../assets/group-6-18-1-jpg.png';
import pageLogo from '../assets/page-1-1-1.png';
import paymentImg from '../assets/payment-png.png';
import { fetchProducts } from '../lib/api';
import { useCart } from '../context/CartContext';
import Link from 'next/link';
import { useUI } from '../context/UIContext';

export default function Page(): React.ReactElement {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { add, items } = useCart();
  const { openCart } = useUI();

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    fetchProducts()
      .then((res) => {
        if (!mounted) return;
        // backend returns id, name, price, stock — map to UI shape and use local images as placeholders
        const pics = [cardImg1, cardImg2, cardImg3, cardImg4];
        const mapped = res.map((p: any, i: number) => ({
          id: p.id,
          title: p.name,
          price: `$${Number(p.price).toFixed(2)}`,
          img: pics[i % pics.length],
        }));
        setProducts(mapped);
        setError(null);
      })
      .catch((err) => setError(String(err)))
      .finally(() => setLoading(false));
    return () => {
      mounted = false;
    };
  }, []);

  function handleAdd(p: any) {
    add({ product_id: p.id, quantity: 1, title: p.title, price: p.price, img: p.img });
  }

  return (
    <main className="min-h-screen bg-gray-50 text-gray-800">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <img src={pageLogo.src} alt="Foodzy" className="w-20 h-20 object-cover" />
            <div>
              <div className="text-2xl font-black">Foodzy</div>
              <div className="text-xs text-gray-500">A Treasure of Tastes</div>
            </div>
          </div>

            <div className="flex items-center gap-6">
            <nav className="hidden md:flex gap-6 text-sm">
              <a className="hover:text-red-600">Home</a>
              <a className="hover:text-red-600">Category</a>
              <a className="hover:text-red-600">Products</a>
            </nav>

            <div className="hidden md:flex items-center gap-3">
                <div className="relative">
                  <input className="px-4 py-2 border rounded-l-md w-64" placeholder="Search For items..." />
                  <button className="px-4 py-2 bg-red-500 text-white rounded-r-md">Search</button>
                </div>
                <div className="relative">
                  <button onClick={openCart} className="relative inline-flex items-center px-3 py-2 bg-white border rounded">
                    Cart
                    <span className="ml-2 inline-flex items-center justify-center px-2 py-1 text-xs font-bold text-white bg-red-500 rounded-full">{items.length}</span>
                  </button>
                </div>
              </div>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-12 gap-8 items-center">
          <div className="col-span-7">
            <span className="text-sm text-green-600 font-semibold">100% Organic Vegetables</span>
            <h1 className="text-5xl font-extrabold mt-6 leading-tight">The best way to stuff your wallet.</h1>
            <p className="text-gray-600 mt-6 max-w-xl">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Amet
              laboriosam beatae consequuntur.
            </p>

            <div className="mt-8 flex items-center gap-4">
              <input className="px-4 py-3 rounded-md border w-80" placeholder="Your email address" />
              <button className="px-6 py-3 bg-green-500 text-white rounded-md">Subscribe</button>
            </div>
          </div>

          <div className="col-span-5">
            <div className="relative -mr-64 scale-[0.8]">
              <img src={heroImg.src} alt="Hero" className="w-full rounded-lg object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Promo cards */}
      <section className="container mx-auto px-6 -mt-6">
        <div className="grid grid-cols-3 gap-6">
          <div className="bg-yellow-50 rounded-lg p-6 flex items-center gap-4">
            <img src={cardImg1.src} alt="promo" className="w-24 h-24 object-cover rounded" />
            <div>
              <h3 className="font-semibold">Everyday Fresh & Clean</h3>
              <p className="text-sm text-gray-600">Get Our Products</p>
            </div>
          </div>

          <div className="bg-pink-50 rounded-lg p-6 flex items-center gap-4">
            <img src={cardImg2.src} alt="promo" className="w-24 h-24 object-cover rounded" />
            <div>
              <h3 className="font-semibold">Make your Breakfast Healthy</h3>
              <p className="text-sm text-gray-600">Shop Now</p>
            </div>
          </div>

          <div className="bg-blue-50 rounded-lg p-6 flex items-center gap-4">
            <img src={cardImg3.src} alt="promo" className="w-24 h-24 object-cover rounded" />
            <div>
              <h3 className="font-semibold">Best Organic Products</h3>
              <p className="text-sm text-gray-600">Shop Now</p>
            </div>
          </div>
        </div>
      </section>

      {/* Popular products */}
      <section className="container mx-auto px-6 py-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Popular Products</h2>
          <div className="text-sm text-gray-500">All · Milks & Dairies · Coffes & Teas</div>
        </div>

        <div className="grid grid-cols-4 gap-6">
          {loading && <div className="col-span-4 text-center">Loading products...</div>}
          {error && <div className="col-span-4 text-center text-red-600">{error}</div>}
          {!loading && !error && products.map((p) => (
            <div key={p.id} className="bg-white rounded-lg p-4 shadow-sm">
              <Link href={`/product/${p.id}`}>
                  <img src={p.img.src} alt={p.title} className="w-full h-36 object-cover rounded cursor-pointer" />
              </Link>
              <h3 className="mt-3 text-sm font-semibold">
                <Link href={`/product/${p.id}`}>
                  <span className="hover:text-red-600">{p.title}</span>
                </Link>
              </h3>
              <div className="mt-2 flex items-center justify-between">
                <div className="text-green-600 font-bold">{p.price}</div>
                <div className="flex items-center gap-2">
                  <button onClick={() => handleAdd(p)} className="bg-red-500 text-white text-xs px-3 py-1 rounded">Add</button>
                  <button onClick={openCart} className="text-sm px-2 py-1 rounded">View Cart</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Newsletter / CTA */}
      <section className="container mx-auto px-6 py-12">
        <div className="bg-green-50 rounded-lg p-8 flex items-center justify-between">
          <div>
            <h3 className="text-xl font-semibold">Stay home & get your daily needs from our shop</h3>
            <p className="text-gray-600 mt-2">Start Your Daily Shopping with Next Mart</p>
          </div>

          <div className="flex items-center gap-4">
            <input className="px-4 py-3 rounded-md border" placeholder="Your email address" />
            <button className="px-6 py-3 bg-red-500 text-white rounded-md">Subscribe</button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200">
        <div className="container mx-auto px-6 py-12 grid grid-cols-4 gap-6">
          <div>
            <div className="flex items-center gap-3">
              <img src={pageLogo.src} alt="logo" className="w-12 h-12" />
              <div>
                <div className="font-bold">Foodzy</div>
                <div className="text-sm text-gray-500">The biggest market of grocery products.</div>
              </div>
            </div>

            <p className="mt-4 text-sm text-gray-500">51 Green St. Huntington ohaio beach ontario, NY</p>
            <p className="mt-2 text-sm text-gray-500">example@email.com</p>
            <p className="mt-2 text-sm text-gray-500">+91 123 4567890</p>
          </div>

          <div>
            <h4 className="font-semibold mb-3">Company</h4>
            <ul className="text-sm text-gray-600 space-y-2">
              <li>About Us</li>
              <li>Delivery Information</li>
              <li>Privacy Policy</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-3">Category</h4>
            <ul className="text-sm text-gray-600 space-y-2">
              <li>Dairy & Bakery</li>
              <li>Fruits & Vegetable</li>
              <li>Snack & Spice</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-3">Subscribe Our Newsletter</h4>
            <div className="flex items-center gap-3">
              <input className="px-3 py-2 border rounded w-full" placeholder="Search here..." />
              <button className="px-4 py-2 bg-red-500 text-white rounded">Go</button>
            </div>

            <div className="mt-6">
              <img src={paymentImg.src} alt="payments" className="w-40" />
            </div>
          </div>
        </div>

        <div className="bg-gray-50 py-6">
          <div className="container mx-auto px-6 text-center text-sm text-gray-500">© 2025 foodzy, All rights reserved.</div>
        </div>
      </footer>
    </main>
  );
}
