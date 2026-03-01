/* eslint-disable @next/next/no-img-element */
"use client";

import { useEffect, useState } from "react";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import useAuth from "@/hooks/useAuth";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";

type FormInputs = {
  username: string;
  role: string;
  jobTitle: string;
};

const CompleteProfilePage = () => {
  const { completeRegistration } = useAuth();
  const router = useRouter();
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const {
    handleSubmit,
    register,
    formState: { errors },
  } = useForm<FormInputs>();

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      const reader = new FileReader();
      reader.onload = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const onSubmit = async (data: FormInputs) => {
    const { username, role, jobTitle } = data;
    if (username && role && jobTitle) {
      try {
        const userId = sessionStorage.getItem("registration_user_id");
        if (userId) {
          const response = await completeRegistration(
            parseInt(userId),
            username,
            role,
            jobTitle
          );
          if (!response.error) {
            toast.success("تم استكمال الملف الشخصي بنجاح!", {
              position: "top-center",
            });
            sessionStorage.removeItem("registration_user_id");
            sessionStorage.removeItem("registration_step");
            router.push("/auth/login");
          }
        }
      } catch (error) {
        toast.error("حدث خطأ أثناء استكمال الملف الشخصي. حاول مرة أخرى.", {
          position: "top-center",
        });
      }
    } else {
      toast.error("يرجى ملء جميع الحقول المطلوبة.", {
        position: "top-center",
      });
    }
  };

  useEffect(() => {
    const currentStep = sessionStorage.getItem("registration_step");
    if (currentStep && currentStep !== "complete-profile") {
      router.push(`/auth/${currentStep}`);
    }
  }, [router]);

  return (
    <div className="flex flex-col items-center justify-center mb-10">
      <div className="flex items-center justify-center gap-4">
        <h2 className="text-primary font-semibold h-[25px]">التسجيل</h2>
        <div className="w-[2px] h-14 bg-primary"></div>
        <h2 className="font-semibold h-[25px] bg-[linear-gradient(90deg,rgba(17,17,17,1)0%,rgba(231,132,75,1)95%)] bg-clip-text text-transparent">
          استكمال الملف الشخصي
        </h2>
      </div>

      <div className="w-full mt-10 lg:w-1/2">
        <div className="flex flex-col items-center mt-6">
          <div className="avatar">
            <div className="w-24 rounded-full lg:w-44">
              {imagePreview ? (
                <img src={imagePreview} alt="Profile" className="object-cover w-full h-full" />
              ) : (
                <img
                  src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.jpg"
                  alt="Default Avatar"
                  className="object-cover w-full h-full"
                />
              )}
            </div>
          </div>
          <label className="mt-4">
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleImageChange}
            />
            <span className="text-white cursor-pointer btn btn-sm btn-primary">اختر صورة</span>
          </label>
        </div>

        <form
          noValidate
          className="flex flex-col w-full gap-4 mt-6"
          onSubmit={handleSubmit(onSubmit)}
        >
          <fieldset>
            <Input
              type="text"
              label="اسم المستخدم"
              register={register("username", { required: "اسم المستخدم مطلوب" })}
              error={errors.username}
            />
          </fieldset>

          <label className="w-full form-control">
            <div className="label">
              <span className="label-text">تخصص</span>
            </div>
            <select
              className="border-gray-300 select focus:border-primary focus:outline-none"
              {...register("role", { required: "التخصص مطلوب" })}
            >
              <option value="">اختر تخصص</option>
              <option value="freelancer">مستقل</option>
              <option value="client">صاحب عمل</option>
            </select>
            {errors.role && (
              <div className="label">
                <span className="label-text-alt text-error">{errors.role.message}</span>
              </div>
            )}
          </label>

          <label className="w-full form-control">
            <div className="label">
              <span className="label-text">المسمى الوظيفي</span>
            </div>
            <select
              className="border-gray-300 select focus:border-primary focus:outline-none"
              {...register("jobTitle", { required: "المسمى الوظيفي مطلوب" })}
            >
              <option value="">اختر المسمى الوظيفي</option>
              <option value="Frontend Developer">Frontend Developer</option>
              <option value="Backend Developer">Backend Developer</option>
              <option value="Full Stack Developer">Full Stack Developer</option>
              <option value="UI/UX Designer">UI/UX Designer</option>
              <option value="Project Manager">Project Manager</option>
              <option value="Quality Assurance">Quality Assurance</option>
              <option value="DevOps Engineer">DevOps Engineer</option>
              <option value="Data Scientist">Data Scientist</option>
              <option value="Product Manager">Product Manager</option>
            </select>
            {errors.jobTitle && (
              <div className="label">
                <span className="label-text-alt text-error">{errors.jobTitle.message}</span>
              </div>
            )}
          </label>

          <div className="mt-6">
            <Button type="submit">تاكيد</Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CompleteProfilePage;
