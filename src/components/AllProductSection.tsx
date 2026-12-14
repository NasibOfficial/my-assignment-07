"use client";
import { useEffect, useState } from "react";
import ProductCard from "./ProductCard";

const API = process.env.NEXT_PUBLIC_API_URL;
function getUnit(unit: string) {
  if (unit === "kg") return "প্রতি কেজি";
  if (unit === "liter") return "প্রতি লিটার";
  if (unit === "dozen") return "প্রতি ডজন";
  return unit;
}
function getChange(change: any) {
  if (change.dir === "up") return change.pct;
  if (change.dir === "down") return -change.pct;
  return 0;
}
function Section({
  title,
  subtitle,
  items,
}: {
  title: string;
  subtitle?: string;
  items: any[];
}) {
  if (items.length === 0) {
    return null;
  }
  return (
    <div className="mb-12">
      <h2 className="text-base font-bold">{title}</h2>
      {subtitle && (
        <p className="mt-1 text-xs text-base-content/50">{subtitle}</p>
      )}
      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((p) => (
          <ProductCard
            key={p.id}
            id={p.id}
            name={p.nameBn}
            unit={getUnit(p.unit)}
            price={p.today}
            change={getChange(p.change)}
            icon={p.image}
          />
        ))}
      </div>
    </div>
  );
}
export default function AllProductSection() {
  const [products, setProducts] = useState<any[]>([]);
  useEffect(() => {
    fetch(`${API}/products`)
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);
  const increased = products.filter((p) => p.change.dir === "up").slice(0, 6);
  const decreased = products.filter((p) => p.change.dir === "down").slice(0, 6);
  return (
    <section id="products" className="bg-green-50/40">
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        <Section title="🔺 আজ দাম বেড়েছে" items={increased} />
        <Section title="🔻 আজ দাম কমেছে" items={decreased} />
        <Section
          title="সব পণ্য"
          subtitle={`মোট ${products.length} টি পণ্য দেখানো হচ্ছে`}
          items={products}
        />
      </div>
    </section>
  );
}
