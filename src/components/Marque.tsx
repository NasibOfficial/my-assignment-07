"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

const API = process.env.NEXT_PUBLIC_API_URL;
export default function Marquee() {
  const [products, setProducts] = useState<any[]>([]);
  useEffect(() => {
    fetch(`${API}/products`)
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);
  if (products.length === 0) {
    return null;
  }
  const allProducts = [...products, ...products];
  return (
    <div className="overflow-hidden border-y border-slate-200 bg-white py-2">
      <div className="marquee flex w-max">
        {allProducts.map((p, index) => (
          <Link
            key={index}
            href={`/product/${p.id}`}
            className="flex items-center gap-2 border-r border-slate-200 px-4 text-xs whitespace-nowrap"
          >
            <span>{p.image}</span>
            <span className="font-bold">{p.nameBn}</span>
            <span>{p.today} টাকা/কেজি</span>

            {p.change.dir === "up" && (
              <span className="font-bold text-red-600">▲ {p.change.pct}%</span>
            )}
            {p.change.dir === "down" && (
              <span className="font-bold text-green-700">
                ▼ {p.change.pct}%
              </span>
            )}
          </Link>
        ))}
      </div>
    </div>
  );
}
