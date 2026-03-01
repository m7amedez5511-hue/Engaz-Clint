import { mastercardImg, visaImg, vodafoneImg } from "@/images";
import Image from "next/image";
import Credit from "./Credit";

const WithdrawBalance = ({ setWithdraw, setDoneWithdraw }: any) => {
  return (
    <>
      <div className="border border-gray-200 shadow-sm rounded-lg p-6 pb-20">
        <h3 className="font-medium">سحب رصيد</h3>

        <div className="mt-8">
          <label className="mb-6 block text-lg font-semibold">المبلغ</label>
          <label className="input flex items-center gap-2 border-gray-300 focus-within:border-primary focus-within:outline-none w-96">
            <input
              type="number"
              className="grow"
              placeholder="المبلع المراد سحبه"
            />
            <span>دولار</span>
          </label>

          <div className="flex items-center gap-8 mt-8">
            <button
              type="button"
              className="btn btn-lg bg-secondary border-primary"
            >
              <Image src={visaImg} alt="visa" priority width={35} />
              <Image src={mastercardImg} alt="mastercard" priority width={35} />
              Visa/Mastercard
            </button>
            <button
              type="button"
              className="btn btn-lg bg-gray-50 border-gray-400"
            >
              <Image src={vodafoneImg} alt="vodafone" priority width={24} />
              فودافون كاش
            </button>
          </div>
        </div>
      </div>
      <div className="border border-gray-200 shadow-sm rounded-lg p-6 pb-20 mt-8">
        <Credit />

        <div className="mt-20">
          <div className="grid grid-cols-2 gap-6">
            <label className="form-control w-full">
              <label className="label mb-3 font-bold">حامل البطاقة</label>
              <input
                type="text"
                placeholder="محمود رمضان انور اسماعيل"
                className="input border border-gray-300 focus:border-none w-full"
              />
            </label>
            <label className="form-control w-full">
              <label className="label mb-3 font-bold">رقم الحساب</label>
              <input
                type="text"
                placeholder="0000-0000-0000-0000"
                className="input border border-gray-300 focus:border-none w-full"
              />
            </label>
            <label className="form-control w-full">
              <label className="label mb-3 font-bold">
                تاريخ انتهاء الصلاحية
              </label>
              <input
                type="text"
                placeholder="09/24"
                className="input border border-gray-300 focus:border-none w-full"
              />
            </label>
            <label className="form-control w-full">
              <label className="label mb-3 font-bold">رمز الحماية (cvv)</label>
              <input
                type="text"
                placeholder="09/24"
                className="input border border-gray-300 focus:border-none w-full"
              />
            </label>
          </div>
        </div>
      </div>

      <div className="flex justify-center mt-8">
        <button
          className="btn btn-lg  btn-primary text-white"
          onClick={() => {
            setWithdraw(false);
            setDoneWithdraw(true);
          }}
        >
          سحب الرصيد
        </button>
      </div>
    </>
  );
};

export default WithdrawBalance;
