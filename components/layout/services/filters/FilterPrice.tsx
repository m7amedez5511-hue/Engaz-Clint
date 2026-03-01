const FilterPrice = () => {
  return (
    <div className="w-full mb-6">
      <h3 className="text-xl font-bold mb-4">السعر</h3>
      <div className="divider"></div>
      <div className="flex flex-col gap-4">
        <div className="form-control w-full">
          <label className="input-group">
            <span className="w-20 justify-center">من:</span>
            <input
              type="number"
              placeholder="0"
              className="input input-bordered w-full"
            />
            <span className="w-12 justify-center">جنيه</span>
          </label>
        </div>
        <div className="form-control w-full">
          <label className="input-group">
            <span className="w-20 justify-center">إلى:</span>
            <input
              type="number"
              placeholder="5000"
              className="input input-bordered w-full"
            />
            <span className="w-12 justify-center">جنيه</span>
          </label>
        </div>
        <button className="btn btn-primary w-full mt-4">تطبيق</button>
      </div>
    </div>
  );
};

export default FilterPrice;
