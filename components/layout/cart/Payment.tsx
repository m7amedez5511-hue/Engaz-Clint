import { instaPay, paypalImg, QR, virify } from '@/images'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import PaymentMethods from './PaymentMethods'

export default function Payment() {
  return (
    <>
    <div className='border shadow rounded-xl flex flex-col p-6 gap-10 mb-10'>

    <h4>
        دفع المبلغ
    </h4>

    <div className="flex w flex-col gap-3">
    <h5>
        المبلغ
    </h5>

    <p className='lg:w-80 md:w-80 flex justify-between items-center bg-secondary mr-3 p-3'>
        <span>$10.00</span>
        <span>دولار</span>
    </p>
    </div>

    <div className='flex gap-3  mr-3 items-center lg:justify-start justify-center'>



<Link href={""}  className='btn btn-primary lg:w-64 w-44 bg-secondary flex justify-around items-center'>

<Image src={virify} alt='paypalImage' width={20}/>
<Image src={instaPay} alt='paypalImage' width={40}/>

<span>Instapay</span>

</Link>

<Link href={""}  className='btn  lg:w-64 w-44 border-gray-400  flex justify-center items-center'>

<Image src={paypalImg} alt='paypalImage' width={20}/>
<span>PayPal</span>



</Link>


    </div>


    </div>

    <div className="">

    <h5 className='pb-3 border-b-2 border-base-300 fit_content mb-8 '>
      أختر طريقة الدفع 
    </h5>




    <PaymentMethods/>


    </div>
    
    </>
  )
}
