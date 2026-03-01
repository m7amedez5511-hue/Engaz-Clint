"use client";
import Link from "next/link";
import { useForm, SubmitHandler } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import Input from "../../ui/Input";
import { LoginSchema } from "@/utils/schema";
import { useRouter } from "next/navigation";
import Button from "@/components/ui/Button";
import useAuth from "@/hooks/useAuth";
import toast from "react-hot-toast";

type Inputs = {
  method: string;
  password: string;
};

const LoginForm = () => {
  const { login } = useAuth();

  const router = useRouter();
  const {
    handleSubmit,
    register,
    formState: { errors, isValid },
  } = useForm<Inputs>({
    defaultValues: {
      method: "",
      password: "",
    },
    mode: "onTouched",
    resolver: yupResolver(LoginSchema),
  });

  const registerInputs = [
    {
      label: "اسم المستخدم او البريد الالكتروني",
      type: "email",
      register: register("method"),
      error: errors.method,
    },
    {
      label: "كلمة المرور",
      type: "password",
      register: register("password"),
      error: errors.password,
    },
  ];

  const onSubmit: SubmitHandler<Inputs> = async (data) => {
    await login(data.method, data.password);
    router.push("/home");
    toast.success("تم تسجيل الدخول بنجاح");
  };

  const onError: any = (err: any) => {
    // console.log(err);
    console.log("error login");
    
    toast.error("error");
  };

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit, onError)}>
      <div className="flex flex-col gap-4">
        {registerInputs.map((input, index) => (
          <fieldset key={index}>
            <Input {...input} />
          </fieldset>
        ))}
      </div>

      <div className="flex items-center justify-between px-4 my-4">
        <Link href={"/auth/recoverPassword"} className="hover:underline">
          نسيت كلمة المرور
        </Link>

        <div className="form-control">
          <label className="cursor-pointer label">
            <input
              type="checkbox"
              className="rounded-md checkbox checkbox-primary checkbox-xs"
            />
            <span className="pr-2 label-text">تذكرنى</span>
          </label>
        </div>
      </div>

      <Button type="submit" disabled={!isValid} fullWidth>
        تسجيل الدخول
      </Button>

      <p className="my-4 text-sm text-center">
        ليس لديك حساب؟{" "}
        <Link href={"/auth/register"} className="text-primary">
          انشاء حساب
        </Link>
      </p>
     
    </form>
  );
};

export default LoginForm;
