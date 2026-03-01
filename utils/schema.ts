import * as yup from "yup";

const method = yup
  .string()
  .required("هذا الحقل مطلوب")
  .test(
    "is-valid-method",
    "يجب أن يكون إما بريد إلكتروني صحيح أو اسم مستخدم صحيح",
    function (value) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      const usernameRegex = /^[a-zA-Z0-9]+$/;
      return emailRegex.test(value) || usernameRegex.test(value);
    }
  );

  export const RegisterSchema = yup.object({
    first_name: yup.string().required("هذا الحقل مطلوب"),
    last_name: yup.string().required("هذا الحقل مطلوب"),
    email: yup.string().required("هذا الحقل مطلوب").email("هذا الإيميل غير صحيح"),
    mobile: yup
      .string()
      .required("هذا الحقل مطلوب")
      .matches(/^(\+?\d{1,3}[- ]?)?\d{10}$/, "يجب أن يكون رقم الهاتف صالحًا"),
    password: yup
      .string()
      .required("هذا الحقل مطلوب")
      .min(8, "يجيب ان تكون كلمة السر اكتر من 8 ارقام"),
    confirm_password: yup
      .string()
      .required("هذا الحقل مطلوب")
      .oneOf([yup.ref("password")], "كلمة المرور غير متطابقة"),
  });

export const LoginSchema = yup.object({
  method: method,
  password: yup
    .string()
    .required("هذا الحقل مطلوب")
    .min(8, "يجيب ان تكون كلمة السر اكتر من 8 ارقام"),
});
