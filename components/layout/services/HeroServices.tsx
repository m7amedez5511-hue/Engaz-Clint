import { servicesImg } from "@/images";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const HeroServices = () => {
  return (
    <section className="bg-white pt-32 pb-8 lg:pb-32">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 items-center gap-10 lg:gap-20">
          {/* Text Content */}
          <div className="text-center lg:text-right">
            <h1 className="text-3xl md:text-4xl font-bold mb-6">
              مرحبا بك في الخدمات
            </h1>
            <p className="text-lg md:text-xl leading-relaxed mb-8">
              مجموعة واسعة من الخدمات المصغرة الاحترافية لتنمية مشاريعك وأعمالك
              <br />
              بأسعار تبدأ من 5 دولارات
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mt-4">
              <button className="btn btn-primary text-white w-full sm:w-auto">
                تصفح الخدمات
              </button>
              <Link href="/services/add" className="btn btn-secondary w-full sm:w-auto">
                أضف خدمة
              </Link>
            </div>
          </div>

          {/* Image Section */}
          <div className="hidden lg:block">
            <Image src={servicesImg} alt="services" priority />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroServices;
