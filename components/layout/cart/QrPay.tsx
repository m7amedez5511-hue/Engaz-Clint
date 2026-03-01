import { QR } from '@/images'
import Image from 'next/image'
import React from 'react'



export default function QrPay() {





  return (
      <>
      {/* The button to open modal QR */}
<a href="#my_modal_8"  className="btn pay_btn btn-primary bg-white  w-96  justify-between hover:bg-white">

<label htmlFor="payOne"> Qr  </label>


</a>

{/* Put this part before </body> tag */}
<div className="modal" role="dialog" id="my_modal_8">
  <div className="modal-box bg-black">
    <div className='flex flex-col justify-center items-center gap-6  text-white p-6 rounded-lg'>
      <h4 >الرجاء التصوير لستكمال عملية الدفع</h4>
      <Image src={QR} alt='this qr to payment'/>
    <div className="modal-action">
      <a href="#" className="btn btn-primary text-white  py-2 px-10">تم</a>
    </div>
    </div>
  </div>
</div>


</>




  )
}
