import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";

const AddOffferForm = () => {
  return (
    <form className="mt-16">
      <h4>أضف عرضك</h4>
      <div className="flex items-center gap-6">
        <Input type="number" label="مده التسليم (بالأيام)" required />
        <Input type="number" label="سعر العرض (بالدولار)" required />
      </div>

      <Textarea label="تفاصيل العرض" required />

      <div className="mt-6">
        <Button type="submit">أضف عرضك
          
        </Button>
      </div>
    </form>
  );
};

export default AddOffferForm;
