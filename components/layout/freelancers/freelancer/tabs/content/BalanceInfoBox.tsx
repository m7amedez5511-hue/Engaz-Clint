import { balanceIcon } from "@/icons";
import Image from "next/image";

const BalanceInfoBox = ({ setBalanceInfo, setWithdraw }: any) => {
  return (
    <div className="border border-gray-300 rounded-lg p-6 pb-20">
      <div className="flex justify-between items-center mb-16">
        <div className="flex items-center gap-4">
          <Image src={balanceIcon} alt="balance" />
          <h3 className="font-medium">الرصيد</h3>
        </div>

        <button
          className="btn btn-primary text-white"
          onClick={() => {
            setBalanceInfo(false);
            setWithdraw(true);
          }}
        >
          سحب الرصيد
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-y-16">
        <div className="flex flex-col items-center gap-12">
          <h3 className="font-medium">مجموع الأرباح</h3>
          <h2 className="font-medium">$500.00</h2>
        </div>
        <div className="flex flex-col items-center gap-12">
          <h3 className="font-medium">ايجمالي الرصيد</h3>
          <h2 className="font-medium">$450.00</h2>
        </div>
        <div className="flex flex-col items-center gap-12">
          <h3 className="font-medium">الرصيد المعلق</h3>
          <h2 className="font-medium">$50.00</h2>
        </div>
        <div className="flex flex-col items-center gap-12">
          <h3 className="font-medium">قابل للشراء</h3>
          <h2 className="font-medium">$0.00</h2>
        </div>
        <div className="flex flex-col items-center gap-12">
          <h3 className="font-medium">الرصيد القابل للسحب</h3>
          <h2 className="font-medium">$450.00</h2>
        </div>
      </div>
    </div>
  );
};

export default BalanceInfoBox;
