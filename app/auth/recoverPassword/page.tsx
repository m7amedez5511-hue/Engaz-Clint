import ImageSection from '@/components/layout/auth/ImageSection';
import RecoverPassword from '@/components/layout/auth/RecoverPassword';
import { signImg, verifyImg } from '@/images';
import { Metadata } from 'next';
import React from 'react'
export const metadata: Metadata = {
  title: "تسجيل الدخول",
};
function recoverPassword() {
  return (
    <div className="flex flex-col-reverse lg:grid lg:grid-cols-2 items-center gap-20">
      <div className="flex flex-col gap-2 w-full">
        <div className="text-center">
          <h3 className='mb-4'> إستعادة كلمة السر</h3>
          <p className=' text-lg'>
            لقد نسيت كلمة السر
          </p>
          
        </div>

        <RecoverPassword />
      </div>
      <div>
        <ImageSection imgSrc={verifyImg} />
      </div>
    </div>
  );
}

export default recoverPassword