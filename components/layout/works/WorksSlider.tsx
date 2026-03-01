"use client";
import WorkSliderItem from "./WorkSliderItem";
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";

// import required modules
import { FreeMode, Navigation, Autoplay } from "swiper/modules";
import { workImg } from "@/images";

const WorksSlider = () => {
  return (
    <div className="container mb-8">
      <div className="relative">
        <div className="mb-20">
          <h3 className="text-gray-400 font-medium text-3xl">
            أحدث الأعمال الحرة!
          </h3>
          <h2 className="text-3xl lg:text-4xl font-medium mt-2">
            الأعمال <span className="text-primary">المنشورة</span> مؤخرا
          </h2>
        </div>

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
            <WorkSliderItem
              imgSrc={workImg}
              title="بحاجة إلى المسئولين الاقتصاديين"
              desc="نحن بحاجة إلى مُحسّنات محرّكات البحث (SEO) لشركتنا والذي سيسمح لشركتنا بالارتقاء إلى مستوى أعلى"
              id={1}
              price={500}
            />
          </SwiperSlide>
          <SwiperSlide>
            <WorkSliderItem
              imgSrc={workImg}
              title="بحاجة إلى المسئولين الاقتصاديين"
              desc="نحن بحاجة إلى مُحسّنات محرّكات البحث (SEO) لشركتنا والذي سيسمح لشركتنا بالارتقاء إلى مستوى أعلى"
              id={1}
              price={500}
            />
          </SwiperSlide>
          <SwiperSlide>
            <WorkSliderItem
              imgSrc={workImg}
              title="بحاجة إلى المسئولين الاقتصاديين"
              desc="نحن بحاجة إلى مُحسّنات محرّكات البحث (SEO) لشركتنا والذي سيسمح لشركتنا بالارتقاء إلى مستوى أعلى"
              id={1}
              price={500}
            />
          </SwiperSlide>
          <SwiperSlide>
            <WorkSliderItem
              imgSrc={workImg}
              title="بحاجة إلى المسئولين الاقتصاديين"
              desc="نحن بحاجة إلى مُحسّنات محرّكات البحث (SEO) لشركتنا والذي سيسمح لشركتنا بالارتقاء إلى مستوى أعلى"
              id={1}
              price={500}
            />
          </SwiperSlide>
          <SwiperSlide>
            <WorkSliderItem
              imgSrc={workImg}
              title="بحاجة إلى المسئولين الاقتصاديين"
              desc="نحن بحاجة إلى مُحسّنات محرّكات البحث (SEO) لشركتنا والذي سيسمح لشركتنا بالارتقاء إلى مستوى أعلى"
              id={1}
              price={500}
            />
          </SwiperSlide>
          <SwiperSlide>
            <WorkSliderItem
              imgSrc={workImg}
              title="بحاجة إلى المسئولين الاقتصاديين"
              desc="نحن بحاجة إلى مُحسّنات محرّكات البحث (SEO) لشركتنا والذي سيسمح لشركتنا بالارتقاء إلى مستوى أعلى"
              id={1}
              price={500}
            />
          </SwiperSlide>
          <SwiperSlide>
            <WorkSliderItem
              imgSrc={workImg}
              title="بحاجة إلى المسئولين الاقتصاديين"
              desc="نحن بحاجة إلى مُحسّنات محرّكات البحث (SEO) لشركتنا والذي سيسمح لشركتنا بالارتقاء إلى مستوى أعلى"
              id={1}
              price={500}
            />
          </SwiperSlide>
        </Swiper>
      </div>
    </div>
  );
};

export default WorksSlider;
