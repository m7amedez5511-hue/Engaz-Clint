import { transactionsIcon } from "@/icons";
import Image from "next/image";

const TransactionsInfoBox = () => {
  return (
    <div className="border border-gray-300 rounded-lg p-6 pb-20">
      <div className="flex items-center gap-4 mb-16">
        <Image src={transactionsIcon} alt="transactions" />
        <h3 className="font-medium">المعاملات</h3>
      </div>

      <div className="overflow-x-auto">
        <table className="table text-xl">
          {/* head */}
          <thead className="text-xl bg-gray-200 text-center">
            <tr>
              <th className="border-l border-gray-300">القيمه</th>
              <th className="border-l border-gray-300">التفاصيل</th>
              <th className="border-l border-gray-300">الرصيد</th>
              <th>التاريخ</th>
            </tr>
          </thead>
          <tbody className="text-center">
            {/* row 1 */}
            <tr>
              <td className="border-l border-gray-300">200$</td>
              <td className="border-l border-gray-300">سحب رصيد</td>
              <td className="border-l border-gray-300">1500$</td>
              <td>10/4/2024</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TransactionsInfoBox;
