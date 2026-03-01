import NewPassword from '@/components/layout/auth/NewPassword';
import { Metadata } from 'next';
import React from 'react'
export const metadata: Metadata = {
  title: "تغيير كلمة المرور",
};
export default function RecoverPassword() {
 
  
  
  return (
    <div className="flex flex-col  gap-3 w-full mb-10 ">
      <div className="text-center">
        <h3 className='mb-4'>إعادة تعيين كلمة السر </h3>
      
        
      </div>
<NewPassword/>
      
    </div>
  )
}
