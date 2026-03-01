import { Rating } from "@smastrom/react-rating";
import Link from "next/link";
import React from "react";
type chateSideProps={
  name:string,
  personJop:string,
  
}
function ChatSide({name,personJop}:chateSideProps) {
  return (
    <div className="p-4">
      <label className=" input input-bordered flex items-center gap-2">
  <input type="text" className="grow" placeholder="Search" />
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 16 16"
    fill="currentColor"
    className="h-4 w-4 opacity-70">
    <path
      fillRule="evenodd"
      d="M9.965 11.026a5 5 0 1 1 1.06-1.06l2.755 2.754a.75.75 0 1 1-1.06 1.06l-2.755-2.754ZM10.5 7a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0Z"
      clipRule="evenodd" />
  </svg>
</label>


      

      <div className="collapse  rounded-box">
        <input type="checkbox" />



        <div className="collapse-title text-lg font-medium px-2 mb-3">

          <div className="flex  items-start mb-4 justify-between my-4 hover:bg-primary ">
           <div className="flex">
           <div className="relative ">
          <span className="absolute text-green-500 right-0 bottom-3">
            <svg width={15} height={15}>
              <circle cx={5} cy={5} r={5} fill="currentColor" />
            </svg>
          </span>
          <img
            src="https://images.unsplash.com/photo-1549078642-b2ba4bda0cdb?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=3&w=144&h=144"
            alt=""
            className="w-8 h-8  rounded-full"
          />
        </div>
            <div className="mr-4 text-right">
              <h5 className="text font-semibold">{name}</h5>
              
              <p className="text-primary mt-1 text-sm">{personJop}</p>
              
            </div>
           </div>
            <span className="text-gray-400 text-sm mr-3">
                20/10/2024
              </span>
          </div>
        </div>



        <div className="collapse-content flex flex-col justify-center items-start ">
          <div className="flex flex-col w-[100%] gap-3">
            <Link
              href={""}
              className=" border-t flex justify-between items-center border-b hover:bg-primary hover:text-white text-lg cursor-pointer px-6 py-2"
            >
            <span>  تم الموافقة</span>
            <span> (2) </span>
            </Link>
            <Link
              href={""}
              className=" border-t flex justify-between items-center border-b hover:bg-primary hover:text-white text-lg cursor-pointer px-6 py-2"
            >
            <span>  تم التعديل</span>
            <span> (2) </span>
            </Link>
            <Link
              href={""}
              className=" border-t flex justify-between items-center border-b hover:bg-primary hover:text-white text-lg cursor-pointer px-6 py-2"
            >
            <span>  تم الرفض</span>
            <span> (2) </span>
            </Link>
          
           
          </div>
        </div>
      </div>


      
      </div>


      
      
    
  );
}

export default ChatSide;
