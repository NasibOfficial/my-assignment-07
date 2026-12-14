"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";

export default function ProfilePage() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    if (user) {
      setName(user.name);
    }
  }, [user]);
  useEffect(() => {
    if (!isPending && !session) {
      router.push("/signin");
    }
  }, [isPending, session, router]);
  async function handleSignOut() {
    await authClient.signOut();
    toast.success("সাইন আউট হয়েছে");
    router.push("/");
  }
  async function handleUpdate(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (name.trim() === "") {
      toast.error("নাম লিখুন");
      return;
    }
    setLoading(true);
    const { error } = await authClient.updateUser({ name: name });
    setLoading(false);
    if (error) {
      toast.error("আপডেট করা যায়নি");
    } else {
      toast.success("প্রোফাইল আপডেট হয়েছে");
    }
  }
  if (isPending || !user) {
    return (
      <div className="grid min-h-[60vh] place-items-center text-sm text-slate-500">
        লোড হচ্ছে...
      </div>
    );
  }
  return (
    <div className="bg-green-50/40 px-4 py-10">
      <div className="mx-auto max-w-2xl">
        <h1 className="text-2xl font-extrabold text-slate-900">
          আমার প্রোফাইল
        </h1>
        <p className="mt-1 text-xs text-slate-500">
          আপনার অ্যাকাউন্টের তথ্য এখানে দেখুন।
        </p>
        <div className="mt-6 flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex items-center gap-4">
            {user.image ? (
              <img
                src={user.image}
                alt={user.name}
                className="size-14 rounded-xl object-cover"
              />
            ) : (
              <div className="grid size-14 place-items-center rounded-xl bg-green-100 text-xl font-bold text-green-700">
                {user.name.charAt(0)}
              </div>
            )}
            <div>
              <h2 className="text-sm font-bold text-slate-900">{user.name}</h2>
              <p className="text-xs text-slate-500">{user.email}</p>
            </div>
          </div>
          <button
            onClick={handleSignOut}
            className="rounded-lg border border-red-300 px-3 py-1.5 text-xs font-semibold text-red-500 hover:bg-red-50"
          >
            সাইন আউট
          </button>
        </div>
        <div className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h3 className="text-sm font-bold text-slate-900">তথ্য</h3>
          <form onSubmit={handleUpdate} className="mt-5 flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-slate-700">
                নাম
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="আপনার নাম লিখুন"
                className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-sm focus:border-green-700 focus:outline-none"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="h-11 w-full rounded-xl bg-green-700 text-sm font-semibold text-white shadow-md hover:bg-green-800 disabled:opacity-60"
            >
              {loading ? "আপডেট হচ্ছে..." : "আপডেট"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
