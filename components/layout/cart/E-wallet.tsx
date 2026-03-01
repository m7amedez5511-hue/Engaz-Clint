import React from 'react'

export default function EWallet() {
  const payTypes:string[]=['QR','محفظة الكتونية ',"جساب انستاباح"]
  return (
    <div>

 


{/* The button to open modal */}
<label htmlFor="my_modal_6" className="btn btn-primary bg-white  w-96  justify-between hover:bg-white"> محفظه ألكترونية </label>

{/* Put this part before </body> tag */}
<input type="checkbox" id="my_modal_6" className="modal-toggle" hidden/>
<div className="modal" role="dialog">
  <div className="modal-box bg-black ">
  <div className='flex flex-col justify-center items-center gap-14  text-white p-6 rounded-lg'>
      <h4 >الرجاء الارسال علي رقم من الارقتم الاتية</h4>
      <div className='flex flex-col items-center justify-center gap-3'>
      <span className='border border-white px-6 text-3xl py-3 rounded-lg'>
        01015397231
      </span>
      <span className='border border-white px-6 text-3xl py-3 rounded-lg'>
        01015397231
      </span>
      </div>
      
    
  
      <label htmlFor="my_modal_6" className="btn btn-primary py-2 px-10 text-white">تم</label>
    </div>
    <div className="modal-action">
    </div>
  </div>
</div>



</div>
  )
}
