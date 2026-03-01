import React from 'react'
import { RxDotFilled } from "react-icons/rx";
import { PiLineVerticalLight } from "react-icons/pi";



export default function AskMe() {
  return (
    <div className='border shadow-md rounded-md flex flex-col justify-center items-start '>


        <h4 className='py-4 border-b-2 border-black pr-2 w-full block'>
            الأسئلة الشائعة
        </h4>

        <div className="flex  justify-around w-full  gap-2 items-start mb-2  p-2 border-b ">
                <div className="collapse collapse-arrow  rounded-box ">
                    < input type="checkbox" />
                        <p className="collapse-title  font-medium  flex items-center justify-start mr-5 ">
            <span className='text-3xl text-primary'>
                <RxDotFilled/> 
                </span> 
            المشترى كيف يتضمن انجاز استلام الخدمة؟
            </p>
          <div className="collapse-content flex justify-start items-center ">
          <span className=' text-7xl mr-0  text-primary'>
            <PiLineVerticalLight/>
            </span>
           <p>
            
           نضمن في انجاز حقوق البائع والمشتري من خلال عملنا كوسيط بينهما، بعد أن تقوم بشراء الخدمة يبقى المبلغ معلقاً ولا يتم تحويله لرصيد البائع إلا بعد استلام الخدمة من طرفك بشكل كامل

           </p>
          </div>
        </div>

</div>



        <div className="flex  justify-around w-full  gap-2 items-start mb-2  p-2 border-b ">
                <div className="collapse collapse-arrow  rounded-box ">
                    < input type="checkbox" />
                        <p className="collapse-title  font-medium  flex items-center justify-start mr-5 ">
            <span className='text-3xl text-primary'>
                <RxDotFilled/> 
                </span> 
                هل أستطيع التواصل مع مقدم الخدمة قبل الشراء؟
            </p>
          <div className="collapse-content flex justify-start items-center ">
          <span className=' text-7xl mr-0  text-primary'>
            <PiLineVerticalLight/>
            </span>
           <p>
            
           نضمن في انجاز حقوق البائع والمشتري من خلال عملنا كوسيط بينهما، بعد أن تقوم بشراء الخدمة يبقى المبلغ معلقاً ولا يتم تحويله لرصيد البائع إلا بعد استلام الخدمة من طرفك بشكل كامل

           </p>
          </div>
        </div>

</div>




        <div className="flex  justify-around w-full  gap-2 items-start mb-2  p-2 border-b ">
                <div className="collapse collapse-arrow  rounded-box ">
                    < input type="checkbox" />
                        <p className="collapse-title  font-medium  flex items-center justify-start mr-5 ">
            <span className='text-3xl text-primary'>
                <RxDotFilled/> 
                </span> 
                كيف أعدل معلومات حسابي؟            </p>
          <div className="collapse-content flex justify-start items-center ">
          <span className=' text-7xl mr-0  text-primary'>
            <PiLineVerticalLight/>
            </span>
           <p>
            
           نضمن في انجاز حقوق البائع والمشتري من خلال عملنا كوسيط بينهما، بعد أن تقوم بشراء الخدمة يبقى المبلغ معلقاً ولا يتم تحويله لرصيد البائع إلا بعد استلام الخدمة من طرفك بشكل كامل

           </p>
          </div>
        </div>

</div>



        <div className="flex  justify-around w-full  gap-2 items-start mb-2  p-2 border-b mb-20">
                <div className="collapse collapse-arrow  rounded-box ">
                    < input type="checkbox" />
                        <p className="collapse-title  font-medium  flex items-center justify-start mr-5 ">
            <span className='text-3xl text-primary'>
                <RxDotFilled/> 
                </span> 
                كيف أدفع للبائع؟               
                 </p>
          <div className="collapse-content flex justify-start items-center ">
          <span className=' text-7xl mr-0  text-primary'>
            <PiLineVerticalLight/>
            </span>
           <p>
            
           نضمن في انجاز حقوق البائع والمشتري من خلال عملنا كوسيط بينهما، بعد أن تقوم بشراء الخدمة يبقى المبلغ معلقاً ولا يتم تحويله لرصيد البائع إلا بعد استلام الخدمة من طرفك بشكل كامل

           </p>
          </div>
        </div>

</div>




    </div>
  )
}

