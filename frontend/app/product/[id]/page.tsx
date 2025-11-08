"use client";
import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { fetchProduct, fetchProducts } from '../../../lib/api';
import { useCart } from '../../../context/CartContext';
import placeholder from '../../../assets/group-6-18-1-jpg-1.png';
import card1 from '../../../assets/group-9-18-4-jpg-1.png';
import card2 from '../../../assets/group-8-18-3-jpg-1.png';
import card3 from '../../../assets/group-7-18-2-jpg-1.png';

export default function ProductPage(): React.ReactElement {
  const params = useParams();
  const router = useRouter();
  const { id } = params as any;
  const [product, setProduct] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [qty, setQty] = useState(1);
  const { add } = useCart();
  const [popular, setPopular] = useState<any[]>([]);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    fetchProduct(id)
      .then((p) => {
        if (!mounted) return;
        setProduct(p);
        setError(null);
      })
      .catch((e) => setError(String(e)))
      .finally(() => setLoading(false));

    fetchProducts().then((list) => {
      if (!mounted) return;
      setPopular(list.slice(0, 4).map((p: any, i: number) => ({ ...p, img: [card1, card2, card3][i % 3] })));
    }).catch(() => {});

    return () => { mounted = false; };
  }, [id]);

  function handleAddToCart() {
    if (!product) return;
    add({ product_id: product.id, quantity: qty, title: product.name, price: `$${Number(product.price).toFixed(2)}`, img: placeholder });
    // redirect to checkout or show toast
    router.push('/checkout');
  }

  if (loading) return <div className="p-8">Loading...</div>;
  if (error) return <div className="p-8 text-red-600">{error}</div>;
  if (!product) return <div className="p-8">Product not found</div>;

  return (
    <div className="container mx-auto px-6 py-12">
      <div className="grid grid-cols-12 gap-8">
        <aside className="col-span-3">
          <div className="bg-white p-4 rounded shadow">
            <h4 className="font-semibold mb-4">Product Category</h4>
            {/* categories / filters - placeholder */}
            <div className="text-sm text-gray-600">Juice & Drinks</div>
          </div>
        </aside>

        <section className="col-span-9">
          <div className="grid grid-cols-12 gap-6">
            <div className="col-span-6 bg-white p-6 rounded shadow">
              <img src={placeholder.src} alt={product.name} className="w-full h-[360px] object-contain" />
            </div>

            <div className="col-span-6">
              <h1 className="text-2xl font-bold text-gray-900">{product.name}</h1>
              <p className="text-gray-700 mt-2">{product.description || 'No description available.'}</p>

              <div className="mt-4 flex items-center gap-4">
                <div className="text-2xl font-extrabold text-red-600">${Number(product.price).toFixed(2)}</div>
                <div className="text-sm text-gray-400 line-through">${(Number(product.price) + 5).toFixed(2)}</div>
              </div>

              <ul className="mt-4 text-sm text-gray-700 space-y-1">
                <li><strong>Brand:</strong> Example Brand</li>
                <li><strong>Weight:</strong> 200g</li>
                <li><strong>Stock:</strong> {product.stock ?? 'N/A'}</li>
              </ul>

              <div className="mt-6 flex items-center gap-3">
                <div className="flex items-center border rounded">
                  <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="px-3">-</button>
                  <div className="px-4">{qty}</div>
                  <button onClick={() => setQty((q) => q + 1)} className="px-3">+</button>
                </div>

                <button onClick={handleAddToCart} className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded">Add To Cart</button>
              </div>
            </div>
          </div>

          <div className="mt-8 bg-white p-6 rounded shadow">
            <div className="border-b pb-3 mb-4">
              <h3 className="font-semibold">Description</h3>
            </div>
            <p className="text-sm text-gray-700">{product.description || 'No detailed description.'}</p>
          </div>

          <div className="mt-8">
            <h3 className="text-xl font-bold mb-4">Popular Products</h3>
            <div className="grid grid-cols-4 gap-4">
              {popular.map((p) => (
                <div key={p.id} className="bg-white p-4 rounded shadow text-center">
                  <img src={p.img.src} alt={p.name} className="w-full h-28 object-contain mb-2" />
                  <div className="text-sm font-medium">{p.name}</div>
                  <div className="text-green-600 font-bold mt-1">${Number(p.price).toFixed(2)}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
