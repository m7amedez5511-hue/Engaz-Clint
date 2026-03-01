import ServiceCard from "../freelancers/freelancer/tabs/ServiceCard";
import Quantity from "../services/Quantity";

const CartItem = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 min-[550px]:gap-6 border-t border-gray-200 py-6 items-start">
      <div className="w-full md:w-[350px] mb-14">
        <ServiceCard  />
      </div>

      <div className="flex items-center flex-col min-[550px]:flex-row w-full max-xl:max-w-xl max-xl:mx-auto gap-2">
        <h6 className="text-2xl leading-9 text-black w-full max-w-[176px] text-center">
          $5.00
        </h6>
        <Quantity />
        <h6 className="text-2xl leading-9 w-full max-w-[176px] text-center text-primary">
          $120.00
        </h6>
      </div>
    </div>
  );
};

export default CartItem;
