"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import { IProduct } from "@/types/type";

const API = process.env.NEXT_PUBLIC_API_URL;

export default function CategoryPage() {
  const params = useParams();
  const slug = params.slug as string;
  const [loading, setLoading] = useState(true);
  const [sort, setSort] = useState("default");
  const [products, setProducts] = useState<IProduct[]>([]);

  useEffect(() => {
    async function loadData() {
      setLoading(true);
      try {
        const res = await fetch(`${API}/products?category=${slug}`);
        const data = await res.json();
        setProducts(Array.isArray(data) ? data : []);
      } catch (error) {
        setProducts([]);
      }
      setLoading(false);
    }
    loadData();
  }, [slug]);

  if (loading) {
    return (
      <div className="grid min-h-[60vh] place-items-center text-sm text-slate-500">
        লোড হচ্ছে...
      </div>
    );
  }
  if (products.length === 0) {
    return (
      <div className="grid min-h-[60vh] place-items-center text-sm text-slate-500">
        এই ক্যাটাগরিতে কোনো পণ্য পাওয়া যায়নি
      </div>
    );
  }

  const categoryName = products[0].categoryNameBn;
  const categoryIcon = products[0].categoryIcon;

  const items = [...products];
  if (sort === "low") {
    items.sort((a, b) => a.today - b.today);
  } else if (sort === "high") {
    items.sort((a, b) => b.today - a.today);
  }

  function getUnit(unit: string) {
    if (unit === "kg") return "প্রতি কেজি";
    if (unit === "liter") return "প্রতি লিটার";
    if (unit === "dozen") return "প্রতি ডজন";
    return unit;
  }

  function getChange(change: { dir: string; pct: number }) {
    if (change.dir === "up") return change.pct;
    if (change.dir === "down") return -change.pct;
    return 0;
  }
  return (
    <div className="bg-green-50/40">
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="grid size-12 place-items-center rounded-xl bg-green-50 text-2xl">
            {categoryIcon}
          </div>
          <div>
            <h1 className="text-lg font-extrabold text-slate-900">
              {categoryName}
            </h1>
            <p className="text-xs text-slate-500">
              {categoryName} পণ্যের আজকের দাম ও পরিবর্তন
            </p>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-end gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
          <label htmlFor="sort" className="text-xs text-slate-500">
            সাজান
          </label>
          <select
            id="sort"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="rounded-lg border border-slate-200 bg-white px-2 py-1 text-xs focus:border-green-700 focus:outline-none"
          >
            <option value="default">ডিফল্ট</option>
            <option value="low">দাম: কম থেকে বেশি</option>
            <option value="high">দাম: বেশি থেকে কম</option>
          </select>
        </div>

        <p className="mt-4 text-xs text-slate-500">
          মোট {items.length} টি পণ্য দেখানো হচ্ছে
        </p>

        <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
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
    </div>
  );
}
