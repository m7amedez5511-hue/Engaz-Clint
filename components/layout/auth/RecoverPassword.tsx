// "use client";
import Link from "next/link";
import { useForm, SubmitHandler } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import Input from "../../ui/Input";
import { LoginSchema } from "@/utils/schema";
import { useRouter } from "next/navigation";
import Button from "@/components/ui/Button";
import useAuth from "@/hooks/useAuth";
import toast from "react-hot-toast";
import { register } from "module";

type Inputs = {
  method: string;
 
};


const RecoverPassword = () => {
 
  const emailInput={
    label: "البريد الالكتروني",
    type: "email",
    
    error: "",
  }
 

 
  return (
    <>
    <form action="" className="flex flex-col items-center justify-center gap-4 mb-10 ">

<div className="w-full">
<fieldset>
<Input {...emailInput} />
</fieldset>
</div>
  
<Link href="/auth/recoverPassword/newpassword " className="w-full" >
    <Button type="submit" disabled={false} fullWidth>
    التحقق
      </Button>
    </Link>
      <Link href="/auth/login" className="text-xl">
      
      أذهب للخلف
      </Link>

    </form>
    
    </>
  );
};

export default RecoverPassword;
