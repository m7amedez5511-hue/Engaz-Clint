import Quantity from '@/components/layout/services/Quantity'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import Textarea from '@/components/ui/Textarea'
import { eyeIcon, heartIcon, pictureIcon } from '@/icons'
import { Rating } from '@smastrom/react-rating'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

export default function FreelancersInfo() {
  return (
   <div>
     <div className=" bg-secondary p-6 lg:w-96 flex flex-col">
    {/* Avatar and Name */}
    <div className="flex  justfy-center items-center mb-4">
      <div className="w-20 h-20 rounded-full flex   overflow-hidden border-2 border-primary">
        <img
          src="https://via.placeholder.com/50"
          alt="Freelancer"
          className="w-full h-full object-cover"
        />
      </div>
      <div className="mr-4 text-right">
        <h5 className="text-xl font-semibold">محمد عز</h5>
        
        <div className="flex items-center justify-start mt-2">
          <Rating style={{ maxWidth: 100 }} value={4} readOnly />
        </div>
      </div>
    </div>

   

  
    {/* Profile Button */}
    <Link href="/" className="btn btn-primary text-white ">
    أجعل المشروع عام
    </Link>
  </div>
  <form className="flex flex-col gap-4 w-full mt-8">
  <Input type="text" required label="العنوان" />
  <Textarea label="الوصف" required />
  <div className="flex items-end text-center gap-4  justify-center  mt-2">
    <Input type="text"  required label="القسم" />
    <Input type="text"  label="المهارات (حد اقصي خمسة مهارات)" />
    <Input type="number" required label="الميزانية المتوقعة" />
  </div>

  <div className="label">
    <span className="flex items-center">
      وقت التسليم <span className="text-red-400 text-2xl">*</span>{" "}
      <span>(حد اقصي 30 يوم)</span>
    </span>
  </div>

  <div className="w-52">
    <Quantity />
  </div>

  <div className="flex items-start justify-center flex-col w-64 gap-4 mt-6">
    <label
      htmlFor="dropzone-file"
      className="flex flex-col items-center justify-center w-full h-32 border-2 border-gray-300 rounded-lg cursor-pointer"
    >
      <div className="flex flex-col items-center justify-center pt-5 pb-6">
        <svg
          className="w-8 h-8 mb-4 text-gray-500"
          aria-hidden="true"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 20 16"
        >
          <path
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2"
          />
        </svg>
        <p className="mb-2 text-sm text-gray-500">اضغط لارفاق صوره</p>
      </div>
      <input id="dropzone-file" type="file" className="hidden" />
    </label>
  </div>
  <div className="w-32 mt-4">
    <Button type="submit" fullWidth>
      انشاء
    </Button>
  </div>

</form>
   </div>
  )
}
