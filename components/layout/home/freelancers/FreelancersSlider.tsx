"use client";
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";

// import required modules
import { FreeMode, Pagination, Autoplay } from "swiper/modules";

import FreelanceItem from "./FreelanceItem";
import { freelancerImg } from "@/images";

const FreelancersSlider = () => {
  return (
    <div className="container text-center my-20">
      <h3 className="text-gray-400"> هل تبحث عن المنجزين؟ </h3>
      <h2 className="text-3xl mt-4">
        يوجد هنا أفضل <span className="text-primary">ملفات المنجزين</span> 
      </h2>
      <div className="my-20 relative">
        <Swiper
          slidesPerView={1.5}
          spaceBetween={30}
          freeMode={true}
          pagination={{
            clickable: true,
          }}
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
          modules={[FreeMode, Pagination, Autoplay]}
          className="mySwiper home"
        >
          <SwiperSlide>
            <FreelanceItem
              imgSrc={freelancerImg}
              name="مؤمن جمال"
              jobTitle="مصمم جرافيك"
            />
          </SwiperSlide>
          <SwiperSlide>
            <FreelanceItem
              imgSrc={freelancerImg}
              name="مؤمن جمال"
              jobTitle="مصمم جرافيك"
            />
          </SwiperSlide>
          <SwiperSlide>
            <FreelanceItem
              imgSrc={freelancerImg}
              name="مؤمن جمال"
              jobTitle="مصمم جرافيك"
            />
          </SwiperSlide>
          <SwiperSlide>
            <FreelanceItem
              imgSrc={freelancerImg}
              name="مؤمن جمال"
              jobTitle="مصمم جرافيك"
            />
          </SwiperSlide>
          <SwiperSlide>
            <FreelanceItem
              imgSrc={freelancerImg}
              name="مؤمن جمال"
              jobTitle="مصمم جرافيك"
            />
          </SwiperSlide>
          <SwiperSlide>
            <FreelanceItem
              imgSrc={freelancerImg}
              name="مؤمن جمال"
              jobTitle="مصمم جرافيك"
            />
          </SwiperSlide>
          <SwiperSlide>
            <FreelanceItem
              imgSrc={freelancerImg}
              name="مؤمن جمال"
              jobTitle="مصمم جرافيك"
            />
          </SwiperSlide>
          <SwiperSlide>
            <FreelanceItem
              imgSrc={freelancerImg}
              name="مؤمن جمال"
              jobTitle="مصمم جرافيك"
            />
          </SwiperSlide>
          <SwiperSlide>
            <FreelanceItem
              imgSrc={freelancerImg}
              name="مؤمن جمال"
              jobTitle="مصمم جرافيك"
            />
          </SwiperSlide>
        </Swiper>
      </div>
    </div>
  );
};

export default FreelancersSlider;
