import Link from 'next/link'
import React from 'react'

export default function MainDetails() {
  return (
    <div className="flex  justify-around   gap-2 items-start mb-4 bg-secondary p-6 rounded-lg shadow">
    <div className="collapse collapse-arrow  rounded-box">
              <input type="checkbox" />
              <div className="collapse-title text-lg font-medium border-b  border-b-2 border-secondary mb-6">التفاصيل</div>
              <div className="collapse-content flex flex-col justify-center items-start ">
                <p className='border-b border-secondary pb-4 mb-3'>
                مجموعة متنوعة من التصاميم الخاصة بتطبيقات الموبايل
                </p>
                <div className="flex flex-wrap gap-3">
                <Link href={""} className=' border border-gray-300 rounded-md text-lg cursor-pointer px-6 py-2'>
                figma
                </Link>
                <Link href={""} className=' border border-gray-300 rounded-md text-lg cursor-pointer px-6 py-2'>
                تطبيقات الموبيل
                </Link>
                <Link href={""} className=' border border-gray-300 rounded-md text-lg cursor-pointer px-6 py-2'>
                تطبيقات الموبيل
                </Link>
                <Link href={""} className=' border border-gray-300 rounded-md text-lg cursor-pointer px-6 py-2'>
                تطبيقات الموبيل
                </Link>
                <Link href={""} className=' border border-gray-300 rounded-md text-lg cursor-pointer px-6 py-2'>
                تطبيقات الموبيل
                </Link>
                <Link href={""} className=' border border-gray-300 rounded-md text-lg cursor-pointer px-6 py-2'>
                figma
                </Link>

                </div>

              </div>
            </div>
    
    </div>
  )
}
