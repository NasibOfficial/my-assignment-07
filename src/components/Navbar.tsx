"use client";

import React, { useEffect, useState } from "react";
import {
  Avatar,
  Button,
  Dropdown,
  Label,
  ProgressCircle,
  Separator,
} from "@heroui/react";
import Link from "next/link";
import { signOut, useSession } from "@/lib/auth-client";
import { usePathname } from "next/navigation";
import { ICategory } from "@/types/type";


export default function Navbar() {
  const pathname = usePathname();
  const [categories, setCategories] = useState<ICategory[]>([]);

  const formattedDate = new Date().toLocaleDateString("bn-BD", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  useEffect(() => {
    const fetchCategories = async () => {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/categories`);
      const data = await res.json();
      setCategories(data);
    };
    fetchCategories();
  }, []);

  const { data, isPending } = useSession();
  const handleSignOut = async () => {
    await signOut();
  };
  console.log(data);
  return (
    <header className="w-full bg-white border-b border-slate-200/80 sticky top-0 z-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between py-3.5">
          <div className="flex flex-col gap-1">
            <Link href="/" className="flex items-center gap-2 w-fit">
              <span
                className="text-2xl sm:text-3xl leading-none"
                role="img"
                aria-label="bus"
              ></span>
              <span className="text-xl sm:text-2xl font-extrabold text-black-500 tracking-tight">
                বাজার দর
              </span>
            </Link>

            <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium">
              <span role="img" aria-label="calendar"></span>
              <span>{formattedDate}</span>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            {data?.user.name ? (
              <Dropdown>
                <Button isIconOnly aria-label="Menu" variant="secondary">
                  <Avatar>
                    <Avatar.Image
                      alt={data?.user.name}
                      src={
                        "https://img.heroui.chat/image/avatar?w=400&h=400&u=3"
                      }
                    />
                    <Avatar.Fallback>JD</Avatar.Fallback>
                  </Avatar>
                </Button>
                <Dropdown.Popover>
                  <Dropdown.Menu
                    onAction={(key) => console.log(`Selected: ${key}`)}
                  >
                    <Dropdown.Item id="new-file" textValue="New file">
                      <Link href={"/profile"}>প্রোফাইল</Link>
                    </Dropdown.Item>
                    <Dropdown.Item>
                      <Link href={"/profile/update-profile"}>
                        {" "}
                        আপডেট প্রোফাইল
                      </Link>
                    </Dropdown.Item>

                    <Dropdown.Item>
                      <Button onClick={handleSignOut}>সাইন আউট</Button>
                    </Dropdown.Item>
                  </Dropdown.Menu>
                </Dropdown.Popover>
              </Dropdown>
            ) : (
              <div>
                <Button
                  type="button"
                  variant="ghost"
                  className="h-9 px-3 rounded-xl text-xs sm:text-sm font-semibold text-slate-700 hover:text-[#0d6efd] hover:bg-slate-50 transition-colors"
                >
                  <Link href={"/signin"}>সাইন ইন</Link>
                </Button>

                <Button
                  type="button"
                  variant="primary"
                  className="h-9 sm:h-10 px-4 sm:px-5 rounded-xl bg-[#0d6efd] hover:bg-blue-700 text-white text-xs sm:text-sm font-semibold shadow-sm transition-colors"
                >
                  <Link href={"/signup"}>সাইন আপ</Link>
                </Button>
              </div>
            )}
          </div>
        </div>

        <Separator className="w-full bg-slate-100" />

        <nav
          aria-label="Category Navigation"
          className="flex items-center gap-5 sm:gap-8 py-2.5 overflow-x-auto no-scrollbar"
        >
          {categories.map((cat) => {
            const isActive =
              pathname === `/${cat.slug}` ||
              pathname === `/category/${cat.slug}`;

            return (
              <Link
                key={cat.id}
                href={`/category/${cat.slug}`}
                title={cat.description}
                className={`flex items-center gap-1.5 text-xs sm:text-sm font-medium whitespace-nowrap py-1 transition-colors ${
                  isActive
                    ? "text-[#0d6efd] font-semibold"
                    : "text-slate-700 hover:text-[#0d6efd]"
                }`}
              >
                <span className="text-base leading-none">{cat.icon}</span>
                <span>{cat.nameBn}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
