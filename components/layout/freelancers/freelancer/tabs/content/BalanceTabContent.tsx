"use client";
import { useState } from "react";
import BalanceInfoBox from "./BalanceInfoBox";
import TransactionsInfoBox from "./TransactionsInfoBox";
import WithdrawBalance from "./WithdrawBalance";

const BalanceTabContent = () => {
  const [balanceInfo, setBalanceInfo] = useState(true);
  const [withdraw, setWithdraw] = useState(false);
  const [doneWithdraw, setDoneWithdraw] = useState(false);

  return (
    <div className="py-10 mt-8">
      {balanceInfo && (
        <>
          <BalanceInfoBox
            setBalanceInfo={setBalanceInfo}
            setWithdraw={setWithdraw}
          />

          <div className="mt-20">
            <TransactionsInfoBox />
          </div>
        </>
      )}

      {withdraw && (
        <WithdrawBalance
          setWithdraw={setWithdraw}
          setDoneWithdraw={setDoneWithdraw}
        />
      )}

      {/* {doneWithdraw && ()} */}
    </div>
  );
};

export default BalanceTabContent;
