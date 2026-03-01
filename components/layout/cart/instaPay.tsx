import Link from 'next/link'
import React from 'react'

export default function Instapay() {
 
  return (
    <div>

 


{/* The button to open modal */}
<label htmlFor="my_modal_5" className="btn btn-primary bg-white  w-96  justify-between hover:bg-white"> InstaPay </label>

{/* Put this part before </body> tag */}
<input type="checkbox" id="my_modal_5" className="modal-toggle" hidden/>
<div className="modal" role="dialog">
  <div className="modal-box bg-black  ">
  <div className='flex flex-col justify-center items-center gap-20  text-white p-6 rounded-lg'>
      <h4 >حساب أنستا باي</h4>
      <Link href={""} className='border border-white px-10 text-3xl py-3 rounded-lg'>
        engaz_works@instaPay
      </Link>
     
      
    
  
      <label htmlFor="my_modal_5" className="btn btn-primary py-2 px-10 text-white">تم</label>
    </div>
    <div className="modal-action">
    </div>
  </div>
</div>






</div>
  )
}
