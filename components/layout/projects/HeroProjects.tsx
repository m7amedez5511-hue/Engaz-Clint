import { servicesImg } from "@/images";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const HeroProjects = () => {
  return (
    <section className="bg-white pt-32 pb-8 lg:pb-32">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 place-items-center gap-10 lg:gap-20">
          {/* Text Content */}
          <div className="text-center lg:text-right">
            <h1 className="text-3xl md:text-4xl font-bold mb-6">
              مرحبا بك في المشاريع
            </h1>
            <p className="text-lg md:text-xl leading-relaxed mb-8">
              مجموعة واسعة من المشاريع التي تحتاج إلى منجزين محترفين وبارعين لإنجازها
            </p>
            <Link
              href="/projects/add"
              className="btn btn-primary text-white mt-4"
            >
              أضف مشروع
            </Link>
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

export default HeroProjects;
