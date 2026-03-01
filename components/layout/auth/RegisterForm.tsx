"use client";
import Link from "next/link";
import { useForm, SubmitHandler } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import Input from "../../ui/Input";
import { RegisterSchema } from "@/utils/schema";
import Button from "@/components/ui/Button";
import useAuth from "@/hooks/useAuth";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

type Inputs = {
  first_name: string;
  last_name: string;
  email: string;
  mobile: string;
  password: string;
  confirm_password: string;
};

const RegisterForm = () => {
  const { signUp } = useAuth();
  const router = useRouter();

  const {
    handleSubmit,
    register,
    formState: { errors, isValid },
  } = useForm<Inputs>({
    defaultValues: {
      first_name: "",
      last_name: "",
      email: "",
      mobile: "",
      password: "",
      confirm_password: "",
    },
    mode: "onTouched",
    resolver: yupResolver(RegisterSchema),
  });

  const registerInputs = [
    {
      label: "الاسم الأول",
      type: "text",
      register: register("first_name"),
      error: errors.first_name,
    },
    {
      label: "الاسم الأخير",
      type: "text",
      register: register("last_name"),
      error: errors.last_name,
    },
    {
      label: "البريد الالكتروني",
      type: "email",
      register: register("email"),
      error: errors.email,
    },
    {
      label: "الهاتف المحمول",
      type: "text",
      register: register("mobile"),
      error: errors.mobile,
    },
    {
      label: "كلمة السر",
      type: "password",
      register: register("password"),
      error: errors.password,
    },
    {
      label: "تأكيد كلمه السر ",
      type: "password",
      register: register("confirm_password"),
      error: errors.confirm_password,
    },
  ];

  const onSubmit: SubmitHandler<Inputs> = async (data) => {
    console.log(data);
    try {
      const response = await signUp(
        data.first_name,
        data.last_name,
        data.email,
        data.mobile,
        data.password
      );

      if (response?.data?.id) {
        sessionStorage.setItem("registration_user_id", response.data.id.toString());
        sessionStorage.setItem("registration_step", "verify");

        router.push("/auth/verify");
      } else {
        console.error("Error during sign up");
      }
    } catch (error) {
      console.error("Sign up failed", error);
    }
  };

  const onError: any = (err: any) => {
    console.log(err);
  };

  useEffect(() => {
    const currentStep = sessionStorage.getItem("registration_step");
    if (currentStep && currentStep !== "register") {
      router.push(`/auth/${currentStep}`);
    }
  }, [router]);

  
  return (
    <form noValidate onSubmit={handleSubmit(onSubmit, onError)}>
      <div className="grid grid-cols-2 gap-x-4 gap-y-2">
        {registerInputs.map((input, index) => (
          <fieldset key={index}>
            <Input {...input} />
          </fieldset>
        ))}
      </div>
      <p className="my-4 text-sm">
        <Link href={"/auth/login"} className="text-primary">
        أستكمال الملف الشخصي
        </Link>
      </p>
      <p className="my-4 text-sm">
        بالتسجيل في انجاز انت توافق علي{" "}
        <Link href={"/"} className="text-primary">
          الخصوصية
        </Link>{" "}
        و
        <Link href={"/"} className="text-primary">
          {""} الشروط والاحكام
        </Link>
      </p>

      <Button type="submit" disabled={!isValid} fullWidth>
        تسجيل
      </Button>

      <p className="my-4 text-sm text-center">
        هل لديك حساب بالفعل؟{" "}
        <Link href={"/auth/login"} className="text-primary">
          دخول
        </Link>
      </p>
    </form>
  );
};

export default RegisterForm;
