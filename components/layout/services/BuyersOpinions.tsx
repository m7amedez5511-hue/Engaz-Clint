import { Rating } from "@smastrom/react-rating";

const BuyersOpinions = () => {
  return (
    <div className="mt-8">
      <h3> آراء المشترين</h3>

      <div className="p-8 border border-gray-300 mt-6">
        <div className="flex items-center gap-6">
          <div className="avatar">
            <div className="w-20 rounded-full">
              <img src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.jpg" />
            </div>
          </div>

          <div className="flex flex-col gap-1 w-full">
            <h5 className="text-xl">محمود رمضان</h5>
            <Rating
              style={{ maxWidth: 90 }}
              value={4}
              readOnly
              className="my-1"
            />
            <p>متعاون و متميز الله يعطيه العافيه</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BuyersOpinions;
