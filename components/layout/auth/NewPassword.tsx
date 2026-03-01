import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import React from 'react'

export default function NewPassword() {

    type Inputs = {
        method: string;
        password: string;
      };
    const newPasswordInput = [
       
        {
          label: "كلمة المرور الجديدة"  ,
          type: "password",
          register: "",
          error:""
        },
        {
            label: "تأكيد كلمه المرور ",
            type: "password",
            register: "",
            error: "",
          },
      ];
  return (
    <form action=""className='w-[50%] mx-auto' >
<div className="flex flex-col gap-4 mb-10 " >
        {newPasswordInput.map((input, index) => (
          <fieldset key={index}>
            <Input {...input} />
          </fieldset>
        ))}
      </div>
      <Button type="submit" disabled={true} fullWidth >
        تسجيل 
      </Button>
    </form>
    
  )
}
