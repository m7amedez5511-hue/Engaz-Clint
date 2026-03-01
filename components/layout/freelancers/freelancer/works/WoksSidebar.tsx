"use client";
import { Rating } from '@smastrom/react-rating'
import Link from 'next/link';
import React from 'react'
import { FaEye } from "react-icons/fa";
import { FaShareAlt,FaFacebook,FaWhatsapp,FaTwitter } from "react-icons/fa";
import { IoIosBrowsers } from 'react-icons/io';
import { IoLogoLinkedin } from "react-icons/io5";
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";

// import required modules
import { FreeMode, Pagination, Autoplay } from "swiper/modules";

// import FreelanceItem from "./FreelanceItem";

import MainDetails from './MainDetails';

export default function WorksSidebar() {
  return (
    

<div className=" grid grid-cols-1 gap-3 ">
    {/* Avatar and Name */}
    <div className="flex flex-col justify-center gap-2 items-center mb-4 bg-secondary p-6 rounded-lg shadow">
      <div className="w-20 h-20 rounded-full flex   overflow-hidden border-2 border-primary">
        <img
          src="https://via.placeholder.com/50"
          alt="Freelancer"
          className="w-full h-full object-cover"
        />
      </div>
      <div className="mr-4 flex flex-col justify-center items-center">
        <h5 className="text-xl  font-semibold mb-3">محمد عز</h5>
        <p className='mb-4 text-lg'>مصمم واجهة مستخدم</p>

        <p className=' text-lg'>المستوى : 1</p>

        
        
        <div className="flex items-center justify-start my-4">
          <Rating style={{ maxWidth: 100 }} value={4} readOnly />
        </div>
        <p className='text-center flex gap-2 justify-center items-center'><span className='text-lg'>اخر ظهور</span> <FaEye/> 12ساعه</p>
      </div>
    </div>


    {/* image swiper */}
    <div className="my-20 relative md:hidden xl:hidden block">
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
            
             <div className='overflow-hidden rounded-2xl  cursor-pointer hover:shadow'>
        <img src="https://via.placeholder.com/50" alt="exampel photo" className='w-full'/>
    </div>
          </SwiperSlide>
          <SwiperSlide>
            
             <div className='overflow-hidden rounded-2xl  cursor-pointer hover:shadow'>
        <img src="https://via.placeholder.com/50" alt="exampel photo" className='w-full'/>
    </div>
          </SwiperSlide>
          <SwiperSlide>
            
             <div className='overflow-hidden rounded-2xl  cursor-pointer hover:shadow'>
        <img src="https://via.placeholder.com/50" alt="exampel photo" className='w-full'/>
    </div>
          </SwiperSlide>
          <SwiperSlide>
            
             <div className='overflow-hidden rounded-2xl  cursor-pointer hover:shadow'>
        <img src="https://via.placeholder.com/50" alt="exampel photo" className='w-full'/>
    </div>
          </SwiperSlide>
          <SwiperSlide>
            
             <div className='overflow-hidden rounded-2xl  cursor-pointer hover:shadow'>
        <img src="https://via.placeholder.com/50" alt="exampel photo" className='w-full'/>
    </div>
          </SwiperSlide>
          
        </Swiper>
      </div>


{/* freelancer details */}

    <div className="flex flex-col justify-center  gap-2 items-center mb-4 bg-secondary p-6 rounded-lg shadow">
      <p className='mb-4 text-lg'>
      “انا يحيي مصمم واجهات مستخدم بخبره سنتين
 و سأكون سعيدا للعمل معكم عبر موقع أنجز
فقط تواصل معي.”  
      </p>
      <Link href="/freelancers/1/amploymentInfo"  className="btn btn-primary text-white">وظفني</Link>

    </div>


    {/* mobile detils */}
    <div className="md:hidden xl:hidden block">

<MainDetails/>

</div>

{/* dorbdown */}
<div className="flex  justify-around   gap-2 items-start mb-4 bg-secondary p-6 rounded-lg shadow">
<div className="collapse collapse-arrow  rounded-box">
          <input type="checkbox" />
          <div className="collapse-title text-lg font-medium border-b  border-b-2 border-secondary">التفاصيل</div>
          <div className="collapse-content">
            <ul className='w-full'>
              <li className=' py-6 border-b-2 border-secondary flex justify-between'>
                المشاهدات<span className='mr-4'>120</span>
              </li>
              <li className=' py-6 border-b-2 border-secondary flex justify-between'>
                المفضلة<span className='mr-4'>57357</span>
              </li>
              <li className=' py-6 border-b-2 border-secondary flex justify-between'>
                القسم<span className='mr-4'>واجهة المستخدم</span>
              </li>
            </ul>
          </div>
        </div>

</div>



{/* dorbdown midea */}
<div className="flex  justify-around   gap-2 items-start mb-4 bg-secondary p-6 rounded-lg shadow">
<div className="collapse collapse-arrow  rounded-box">
          <input type="checkbox" />
          <div className="collapse-title text-lg font-medium flex items-center border-b-2 border-secondary mb-4">
            <FaShareAlt/>
            <span className='mr-2'>شارك واربح</span> 
            </div>
          <div className="collapse-content">
            <ul className='w-full flex justify-around items-center '>
             <li className='text-3xl text-black cursor-pointer'>
             <IoIosBrowsers />
             </li>
             <li className='text-3xl text-sky-500 cursor-pointer'>
                <FaFacebook/>
             </li>
             <li className='text-3xl text-black cursor-pointer'>
                <IoLogoLinkedin/>
             </li>
             <li className='text-3xl text-sky-300 cursor-pointer'>
                <FaTwitter/>
             </li>
             <li className='text-3xl text-green-500 cursor-pointer'>
             <FaWhatsapp />
             </li>
             
            </ul>
          </div>
        </div>

</div>

   
    




   

  
    
  </div>
   
  )
}
