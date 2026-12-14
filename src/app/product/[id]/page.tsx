"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";

const API = process.env.NEXT_PUBLIC_API_URL;
export default function ProductDetailsPage() {
  const params = useParams();
  const id = params.id as string;
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    async function loadData() {
      setLoading(true);
      try {
        const res = await fetch(`${API}/products/${id}`);
        const data = await res.json();
        setProduct(data);
      } catch (error) {
        setProduct(null);
      }
      setLoading(false);
    }
    loadData();
  }, [id]);
  if (loading) {
    return (
      <div className="grid min-h-[60vh] place-items-center text-sm text-slate-500">
        লোড হচ্ছে...
      </div>
    );
  }
  if (!product || !product.markets) {
    return (
      <div className="grid min-h-[60vh] place-items-center text-sm text-slate-500">
        পণ্য পাওয়া যায়নি
      </div>
    );
  }
  function getUnit(unit: string) {
    if (unit === "kg") return "কেজি";
    if (unit === "liter") return "লিটার";
    if (unit === "dozen") return "ডজন";
    return unit;
  }
  let lowestMarket = product.markets[0];
  let highestMarket = product.markets[0];
  for (const m of product.markets) {
    if (m.min < lowestMarket.min) {
      lowestMarket = m;
    }
    if (m.max > highestMarket.max) {
      highestMarket = m;
    }
  }
  const difference = Math.abs(product.today - product.yesterday);
  let changeText = "গতকালের তুলনায় দাম অপরিবর্তিত";
  let changeColor = "text-slate-500";
  let arrow = "—";
  if (product.change.dir === "up") {
    changeText = `গতকালের তুলনায় আজ দাম বেড়েছে · ${difference} টাকা`;
    changeColor = "text-red-600";
    arrow = "▲";
  } else if (product.change.dir === "down") {
    changeText = `গতকালের তুলনায় আজ দাম কমেছে · ${difference} টাকা`;
    changeColor = "text-green-700";
    arrow = "▼";
  }
  return (
    <div className="bg-green-50/40">
      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-4 flex flex-wrap items-center gap-2 text-xs text-slate-500">
          <Link href="/" className="hover:text-green-700">
            হোম
          </Link>
          <span>›</span>
          <Link
            href={`/category/${product.category}`}
            className="hover:text-green-700"
          >
            {product.categoryNameBn}
          </Link>
          <span>›</span>
          <span className="text-slate-700">{product.nameBn}</span>
        </div>

        <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <div className="grid size-16 shrink-0 place-items-center rounded-2xl bg-green-50 text-3xl">
              {product.image}
            </div>
            <div>
              <h1 className="text-2xl font-extrabold text-slate-900">
                {product.nameBn}
              </h1>
              <p className="text-xs text-slate-500">
                প্রতি {getUnit(product.unit)} · {product.categoryNameBn}
              </p>
              <p className={`mt-2 text-xs font-semibold ${changeColor}`}>
                {changeText}
              </p>
            </div>
          </div>
          <div className="rounded-xl bg-green-50 px-6 py-3 text-center">
            <p className="text-[11px] text-slate-500">আজকের দাম</p>
            <p className="text-3xl font-extrabold text-slate-900">
              {product.today}
            </p>
            <p className="text-[11px] text-slate-500">
              টাকা / {getUnit(product.unit)}
            </p>
            <p className={`mt-1 text-xs font-semibold ${changeColor}`}>
              {arrow} {product.change.pct}%
            </p>
          </div>
        </div>
        <div className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-sm font-bold text-slate-900">দামের সারসংক্ষেপ</h2>

          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-slate-200 p-4">
              <p className="text-[11px] text-slate-500">সর্বনিম্ন দাম</p>
              <p className="mt-1 text-2xl font-extrabold text-green-700">
                {lowestMarket.min}{" "}
                <span className="text-xs font-semibold">টাকা</span>
              </p>
              <p className="mt-1 text-[11px] text-slate-500">
                {lowestMarket.market}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 p-4">
              <p className="text-[11px] text-slate-500">সর্বোচ্চ দাম</p>
              <p className="mt-1 text-2xl font-extrabold text-red-600">
                {highestMarket.max}{" "}
                <span className="text-xs font-semibold">টাকা</span>
              </p>
              <p className="mt-1 text-[11px] text-slate-500">
                {highestMarket.market}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 p-4">
              <p className="text-[11px] text-slate-500">গড় দাম</p>
              <p className="mt-1 text-2xl font-extrabold text-green-700">
                {product.today}{" "}
                <span className="text-xs font-semibold">টাকা</span>
              </p>
              <p className="mt-1 text-[11px] text-slate-500">
                প্রতি {getUnit(product.unit)}
              </p>
            </div>
          </div>
        </div>
        <div className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-sm font-bold text-slate-900">
            বাজারভিত্তিক আজকের দাম
          </h2>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[500px] text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500">
                  <th className="py-3 font-medium">বাজার</th>
                  <th className="py-3 font-medium">বিভাগ</th>
                  <th className="py-3 text-right font-medium">সর্বনিম্ন</th>
                  <th className="py-3 text-right font-medium">সর্বোচ্চ</th>
                  <th className="py-3 text-right font-medium">গড়</th>
                </tr>
              </thead>
              <tbody>
                {product.markets.map((m: any, index: number) => (
                  <tr
                    key={index}
                    className="border-b border-slate-100 even:bg-green-50/50"
                  >
                    <td className="py-3 font-medium text-slate-800">
                      {m.market}
                    </td>
                    <td className="py-3 text-slate-600">{m.division}</td>
                    <td className="py-3 text-right">{m.min} টাকা</td>
                    <td className="py-3 text-right">{m.max} টাকা</td>
                    <td className="py-3 text-right font-bold">
                      {(m.min + m.max) / 2} টাকা
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
