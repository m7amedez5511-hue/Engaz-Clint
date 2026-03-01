type TextareaProps = {
  label: string;
  register?: any;
  error?: any;
  required?: boolean;
};

const Textarea = ({ label, register, error, required }: TextareaProps) => {
  return (
    <label className="form-control w-full">
      <div className="label">
        <span className="flex items-center">
          {label} {required && <span className="text-red-400 text-2xl">*</span>}
        </span>
      </div>
      <textarea
        className="textarea textarea-md w-full border-gray-300 rounded-md hover:border-primary focus:border-primary focus:outline-none"
        {...register}
      ></textarea>
      {error && (
        <div className="label">
          <span className="label-text-alt text-error">{error?.message}</span>
        </div>
      )}
    </label>
  );
};

export default Textarea;
