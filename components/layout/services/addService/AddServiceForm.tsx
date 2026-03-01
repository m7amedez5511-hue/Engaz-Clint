import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";

const AddServiceForm = () => {
  return (
    <form noValidate className="mt-8 flex flex-col gap-4 w-full">
      <fieldset>
        <Input type="text" label="ماذا سوف تقدم في هذه الخدمه" required />
      </fieldset>
      <fieldset className="flex items-center gap-4">
        <Input type="text" label="القسم" required />
        <Input type="text" label="قسم فرعي" required />
      </fieldset>
      <fieldset>
        <Textarea label="وصف الخدمه" required />
      </fieldset>
      <fieldset>
        <Input type="text" label="فيديو الخدمه (اختياري)" />
      </fieldset>
      <fieldset>
        <Textarea label="تعليمات المشتري" required />
      </fieldset>
      <fieldset>
        <Input type="text" label="المهارات (اختياري)" />
      </fieldset>
      <fieldset className="flex items-center gap-4">
        <Input type="text" label="السعر" required />
        <Input type="text" label="مده التسليم" required />
      </fieldset>
      <fieldset className="flex items-center gap-4">
        <Input type="text" label="الخصم" required />
        <Input type="text" label="لأول (عدد اشخاص)" required />
      </fieldset>
      <fieldset className="flex items-center gap-4">
        
        <Input type="text" label="من تاريخ" />
        <Input type="text" label="الي تاريخ" />
      </fieldset>

      <div className="flex flex-col lg:flex-row items-center gap-4 mt-8">
        <div className="flex items-start justify-center flex-col w-full gap-4">
          <p>الصوره الرئيسية</p>
          <label
            htmlFor="dropzone-file"
            className="flex flex-col items-center justify-center w-full h-64 border-2 border-gray-300 rounded-lg cursor-pointer"
          >
            <div className="flex flex-col items-center justify-center pt-5 pb-6">
              <svg
                className="w-8 h-8 mb-4 text-gray-500"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 20 16"
              >
                <path
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2"
                />
              </svg>
              <p className="mb-2 text-sm text-gray-500">اضغط لارفاق صوره</p>
            </div>
            <input id="dropzone-file" type="file" className="hidden" />
          </label>
        </div>
        <div className="flex items-start justify-center flex-col w-full gap-4">
          <p>الصوره الاضافية</p>
          <label
            htmlFor="dropzone-file"
            className="flex flex-col items-center justify-center w-full h-64 border-2 border-gray-300 rounded-lg cursor-pointer"
          >
            <div className="flex flex-col items-center justify-center pt-5 pb-6">
              <svg
                className="w-8 h-8 mb-4 text-gray-500"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 20 16"
              >
                <path
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2"
                />
              </svg>
              <p className="mb-2 text-sm text-gray-500">اضغط لارفاق صوره</p>
            </div>
            <input id="dropzone-file" type="file" className="hidden" />
          </label>
        </div>
      </div>

      <button type="submit" className="btn btn-primary text-white mt-14">
        اضف الخدمه
      </button>
    </form>
  );
};

export default AddServiceForm;
