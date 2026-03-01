import Link from 'next/link'
import React from 'react'

export default function PayLink() {
 
  return (
    <div>

 


{/* The button to open modal */}
<label htmlFor="my_modal_4" className="btn btn-primary bg-white  w-96  justify-between hover:bg-white"> رايط </label>

{/* Put this part before </body> tag */}
<input type="checkbox" id="my_modal_4" className="modal-toggle" hidden/>
<div className="modal" role="dialog">
  <div className="modal-box bg-black  ">
  <div className='flex flex-col justify-center items-center gap-20  text-white p-6 rounded-lg'>
      <h4 >أضغط علي الرابط</h4>
      <Link href={"https://ipn.eg/S/Engaz_Work/instapay/5RoWfN"} className='border border-white px-10 py-3 rounded-lg'>
      https://ipn.eg/S/Engaz_Work/instapay/5RoWfN
      </Link>
     
      
    
  
      <label htmlFor="my_modal_4" className="btn btn-primary py-2 px-10 text-white">تم</label>
    </div>
    <div className="modal-action">
    </div>
  </div>
</div>







</div>
  )
}
