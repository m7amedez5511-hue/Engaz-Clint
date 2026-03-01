"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const Navbar = ({ className }: { className: string }) => {
  const pathname = usePathname();

  return (
    <nav className={className}>
      <ul className="flex flex-col lg:flex-row justify-center lg:items-center gap-6">
        <li className={pathname === "/home" ? "text-primary" : "text-black"}>
          <Link href="/home" className="font-bold">
            الصفحة الرئيسية
          </Link>
        </li>
        <li
          className={
            pathname.startsWith("/services") ? "text-primary" : "text-black"
          }
        >
          <Link href="/services" className="font-bold">
            الخدمات
          </Link>
        </li>
        <li
          className={
            pathname.startsWith("/projects") ? "text-primary" : "text-black"
          }
        >
          <Link href="/projects" className="font-bold">
            المشاريع
          </Link>
        </li>
        <li
          className={
            pathname === "/freelancers" ? "text-primary" : "text-black"
          }
        >
          <Link href="/freelancers" className="font-bold">
            المنجزين
          </Link>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
