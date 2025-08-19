import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from '@/components/ui/input-otp';
import { Input } from '@/components/ui/input';
import { useNavigate } from 'react-router';

const FormSchema = z.object({
  pin: z.string().min(4, {
    message: 'Your one-time password must be 4 characters.',
  }),
});

const VerifyForm = () => {
  const navigate = useNavigate();

  // 1. Define your form.
  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      pin: '',
    },
  });

  // 2. Define a submit handler.
  function onSubmit(data: z.infer<typeof FormSchema>) {
    // Do something with the form values.
    // ✅ This will be type-safe and validated.
    console.log(data);
    navigate('/confirm-password');
  }

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-mainBg px-4 -mt-5">
      <div className="w-full  p-8 flex flex-col items-center text-center">
        {/* SVG at the top */}
        <img
          src="/assets/icons/verify.svg"
          alt="Postbox"
          className="w-[150px] h-[150px] md:w-[170px] md:h-[170px] mb-8"
        />

        {/* Heading */}
        <h2 className="text-[30px] md:text-[40px] font-bold font-inter text-textDarkGreen mb-2">
          Forgot Your Password
        </h2>

        {/* Description */}
        <p className="text-[18px] md:text-[20px] font-normal font-lato text-textLightGreen">
          We’ve sent a verification code to
        </p>
        <p className="text-[18px] md:text-[20px] font-semibold font-lato text-textLightGreen mb-11">
          swadhin@gmail.com
        </p>

        {/* Email Input */}
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="space-y-8 flex flex-col items-center md:flex-none"
          >
            <FormField
              control={form.control}
              name="pin"
              render={({ field }) => (
                <FormItem className="gap-0 mb-15">
                  <FormControl>
                    <InputOTP maxLength={4} {...field}>
                      <InputOTPGroup className="flex gap-4 !rounded-none">
                        <InputOTPSlot
                          index={0}
                          className="w-[55px] h-[65px] md:w-[60px] md:h-[72px] text-[28px] md:text-[32px] font-inter font-medium  border !rounded-[4px] bg-lightGreen text-white "
                        />
                        <InputOTPSlot
                          index={1}
                          className="w-[55px] h-[65px] md:w-[60px] md:h-[72px] text-[28px] md:text-[32px] font-inter font-medium border !rounded-[4px] bg-lightGreen text-white  "
                        />
                        <InputOTPSlot
                          index={2}
                          className="w-[55px] h-[65px] md:w-[60px] md:h-[72px] text-[28px] md:text-[32px] font-inter font-medium border !rounded-[4px] bg-lightGreen text-white "
                        />
                        <InputOTPSlot
                          index={3}
                          className="w-[55px] h-[65px] md:w-[60px] md:h-[72px] text-[28px] md:text-[32px] font-inter font-medium border !rounded-[4px] bg-lightGreen text-white "
                        />
                      </InputOTPGroup>
                    </InputOTP>
                  </FormControl>

                  <FormMessage />
                </FormItem>
              )}
            />

            <Button
              type="submit"
              className="md:w-[428px] md:h-[60px] w-[350px] h-[55px] font-lato text-[20px] md:text-[24px] text-white bg-lightGreen hover:bg-[#79c491] active:bg-[#4fa56b] transition-colors rounded-[4px] mt-[11px] mb-8"
            >
              Send OTP
            </Button>
          </form>
        </Form>
        <p className="md:w-[428px] w-[350px] font-lato font-medium text-[16px]">
          Didn’t receive an email? Please check your spam folder or request
          another code in 60 seconds.
        </p>
      </div>
    </div>
  );
};

export default VerifyForm;
