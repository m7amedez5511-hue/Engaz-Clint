"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import OtpInput from "react-otp-input";
import Button from "@/components/ui/Button";
import './Verify.css'
import toast from "react-hot-toast";
import useAuth from "@/hooks/useAuth";

const VerifyForm = () => {
  const router = useRouter();
  const { resendOtp, verifyOtp } = useAuth();
  const [otp, setOtp] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [countdown, setCountdown] = useState(90);
  const [isResendDisabled, setIsResendDisabled] = useState(true);

  const userId = sessionStorage.getItem("registration_user_id");

  const handleOtpChange = (value: string) => {
    const isNumeric = /^\d*$/.test(value);
    const isValidLength = value.length <= 6;

    if (isNumeric && isValidLength) {
      setOtp(value);
    } else {
      toast.error("يجب إدخال أرقام فقط، ويجب أن يتكون الرمز من 6 أرقام.", {
        position: "top-center",
      });
    }
  };

  const onSubmit = async (e: any) => {
    e.preventDefault();
  
    if (otp.length !== 6) {
      toast.error("يرجى إدخال رمز مكون من 6 أرقام.", {
        position: "top-center",
      });
      return;
    }
  
    if (!userId) {
      toast.error("حدث خطأ. لا يوجد معرف مستخدم.", {
        position: "top-center",
      });
      return;
    }
  
    setIsLoading(true);
  
    try {
      const response = await verifyOtp(parseInt(userId), otp);
      if (!response.error) {
        toast.success("تم التحقق من الرمز بنجاح!", {
          position: "top-center",
        });
        sessionStorage.setItem("registration_step", "complete-profile");
        router.push("/auth/complete-profile");
      } else {
        toast.error("رمز OTP غير صالح. يرجى المحاولة مرة أخرى.", {
          position: "top-center",
        });
      }
    } catch (error) {
      toast.error("حدث خطأ أثناء التحقق من الرمز. يرجى المحاولة لاحقًا.", {
        position: "top-center",
      });
    } finally {
      setIsLoading(false);
    }
  };
  

  const handleResendOtp = async () => {
    if (userId) {
      try {
        const response = await resendOtp(parseInt(userId));
        if (!response.error) {
          toast.success("تم إرسال رمز OTP جديد إلى بريدك الإلكتروني.", {
            position: "top-center",
          });
          setCountdown(90);
          setIsResendDisabled(true);
        } else {
          toast.error("فشل في إعادة إرسال الرمز. يرجى المحاولة لاحقًا.", {
            position: "top-center",
          });
        }
      } catch (error) {
        toast.error("حدث خطأ أثناء إعادة إرسال الرمز. يرجى المحاولة لاحقًا.", {
          position: "top-center",
        });
      }
    } else {
      toast.error("حدث خطأ. لا يوجد معرف مستخدم.", {
        position: "top-center",
      });
    }
  };


  useEffect(() => {
    const currentStep = sessionStorage.getItem("registration_step");
    if (currentStep && currentStep !== "verify") {
      router.push(`/auth/${currentStep}`);
    }
  }, [router]);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (countdown > 0) {
      timer = setTimeout(() => {
        setCountdown(countdown - 1);
      }, 1000);
    } else {
      setIsResendDisabled(false);
    }
    return () => clearTimeout(timer);
  }, [countdown]);

  // console.log("OTP value on submit:", otp, otp.length);
  // console.log("registration_user_id in localStorage:", userId);

  return (
    <form onSubmit={onSubmit}>
      <div dir="ltr">
        <OtpInput
          value={otp}
          onChange={handleOtpChange}
          numInputs={6}
          renderInput={(props) => (
            <input
              {...props}
              placeholder="0"
              maxLength={1}
              onKeyPress={(e) => {
                if (!/^\d*$/.test(e.key)) {
                  e.preventDefault();
                  toast.error("يجب إدخال أرقام فقط.", {
                    position: "top-center",
                  });
                }
              }}
            />
          )}
          shouldAutoFocus
          containerStyle="flex justify-center items-center gap-4 mb-10"
          inputStyle="!size-14 !border-b-4 !border-gray-400 focus:!border-primary outline-none"
        />
      </div>

      <Button type="submit" fullWidth disabled={isLoading}>
        {isLoading ? "جاري التحقق..." : "التالي"}
      </Button>

      <div className="flex justify-between align-middle">
      <p className="mt-4 text-sm text-center text-gray-500">
        يمكنك إعادة إرسال الرمز بعد {countdown} ثانية
      </p>

      <button
        type="button"
        onClick={handleResendOtp}
        disabled={isResendDisabled}
        className={`block text-center mt-2 text-primary ${isResendDisabled ? 'opacity-50 cursor-not-allowed' : ''}`}
      >
        إعادة إرسال الرمز
      </button>

      </div>

      <Link href={"/auth/register"} className="block mt-4 text-center">
        اذهب للخلف
      </Link>
    </form>
  );
};

export default VerifyForm;
