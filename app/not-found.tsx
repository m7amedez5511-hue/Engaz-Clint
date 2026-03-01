import Footer from "@/components/layout/footer";
import Header from "@/components/layout/header";
import Link from "next/link";

export default function NotFound() {
  return (
    <>
      <div className="flex flex-col items-center justify-center min-h-[68vh] bg-gray-100 text-center p-4">
        <h1 className="text-7xl font-bold text-red-600 mb-4">404</h1>
        <p className="text-2xl mb-6">الصفحة غير موجودة</p>
        <Link
          href="/home"
          className="bg-primary text-white px-6 py-3 rounded-full text-lg hover:bg-primary-dark transition"
        >
          العودة إلى الصفحة الرئيسية
        </Link>
      </div>
      <Footer />
    </>
  );
}
