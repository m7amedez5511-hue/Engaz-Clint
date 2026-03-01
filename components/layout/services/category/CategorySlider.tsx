"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, FreeMode, Navigation } from "swiper/modules";
import CategoryItem from "../../home/categories/CategoryItem";
import { categoryImg } from "@/images";
import { MdFilterList } from "react-icons/md";
import FilterDrawer from "../filters/FilterDrawer";

const CategorySlider = () => {
  return (
   <div className="flex flex-col gap-3">
     <div className="relative pt-16">
      <Swiper
        slidesPerView={1.2}
        spaceBetween={30}
        freeMode={true}
        navigation={true}
        breakpoints={{
          768: {
            slidesPerView: 2,
          },
          1024: {
            slidesPerView: 3,
          },
        }}
        autoplay={{
          delay: 10000,
        }}
        modules={[FreeMode, Navigation, Autoplay]}
        className="mySwiper home"
      >
        <SwiperSlide>
          <CategoryItem imgSrc={categoryImg} title="تسويق الكتروني" service />
        </SwiperSlide>
        <SwiperSlide>
          <CategoryItem imgSrc={categoryImg} title="تسويق الكتروني" service />
        </SwiperSlide>
        <SwiperSlide>
          <CategoryItem imgSrc={categoryImg} title="تسويق الكتروني" service />
        </SwiperSlide>
        <SwiperSlide>
          <CategoryItem imgSrc={categoryImg} title="تسويق الكتروني" service />
        </SwiperSlide>
        <SwiperSlide>
          <CategoryItem imgSrc={categoryImg} title="تسويق الكتروني" service />
        </SwiperSlide>
        <SwiperSlide>
          <CategoryItem imgSrc={categoryImg} title="تسويق الكتروني" service />
        </SwiperSlide>
      </Swiper>
    </div>
   </div>
  );
};

export default CategorySlider;
