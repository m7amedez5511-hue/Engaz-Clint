"use client";

import { useState } from "react";

const Quantity = () => {
  const [quantity, setQuantity] = useState<number>(1);

  const handlePlus = () => {
    if (quantity <= 10) {
      setQuantity(quantity + 1);
    }
  };

  const handleMinus = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  return (
    <div className="flex justify-between items-center gap-4">
      <button
        type="button"
        className="btn btn-primary text-white text-2xl"
        onClick={handlePlus}
      >
        +
      </button>
      <input
        type="text"
        className="w-full py-2.5 rounded-lg text-center text-xl"
        defaultValue={quantity}
      />
      <button
        type="button"
        className="btn btn-primary text-white text-2xl"
        onClick={handleMinus}
      >
        -
      </button>
    </div>
  );
};

export default Quantity;
