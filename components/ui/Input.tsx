type InputProps = {
  type: string;
  label?: string;
  placeholder?: string;
  register?: any;
  error?: any;
  required?: boolean;
  startContent?: any;
  endContent?: any;
  hint?: string;
};

const Input = ({
  type,
  label,
  placeholder,
  register,
  error,
  required,
  startContent,
  endContent,
  hint,
}: InputProps) => {
  return (
    <label className="form-control w-full">
      <div className="label flex justify-start items-center gap-2">
        <span>{label}</span>
        {required && <span className="text-red-400 text-2xl">*</span>}
      </div>
      <div className="relative">
        <input
          type={type}
          className={`input input-md w-full border-gray-300 rounded-md hover:border-primary focus:border-primary focus:outline-none`}
          placeholder={placeholder}
          {...register}
        />

        {startContent && (
          <div className="absolute top-1/2 right-4 -translate-y-1/2">
            {startContent}
          </div>
        )}
        {endContent && (
          <div className="absolute top-1/2 left-4 -translate-y-1/2">
            {endContent}
          </div>
        )}
      </div>
      {error && (
        <div className="label">
          <span className="label-text-alt text-[14px] text-error">{error?.message}</span>
        </div>
      )}
      {hint && (
        <div className="label">
          <span className="label-text-alt text-[#626262]">{hint}</span>
        </div>
      )}
    </label>
  );
};

export default Input;
