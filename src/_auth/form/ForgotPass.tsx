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
import { Input } from '@/components/ui/input';
import { useNavigate } from 'react-router';

const formSchema = z.object({
  email: z.string().email({
    message: 'Please enter a valid email address.',
  }),
});

const ForgotPass = () => {
  const navigate = useNavigate();

  // 1. Define your form.
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: '',
    },
  });

  // 2. Define a submit handler.
  function onSubmit(values: z.infer<typeof formSchema>) {
    // Do something with the form values.
    // ✅ This will be type-safe and validated.
    console.log(values);
    navigate('/verify-form');
  }

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-mainBg px-4 -mt-10">
      <div className="w-full  p-8 flex flex-col items-center text-center">
        {/* SVG at the top */}
        <img
          src="/assets/icons/postbox.svg"
          alt="Postbox"
          className="w-[150px] h-[154px] md:w-[170px] md:h-[174px] mb-8"
        />

        {/* Heading */}
        <h2 className="text-[30px] md:text-[40px] font-bold font-inter text-textDarkGreen mb-2">
          Forgot Your Password
        </h2>

        {/* Description */}
        <p className="text-[18px] md:text-[20px] font-normal font-lato text-textLightGreen mb-11">
          Enter your mail that we provide you a reset PIN
        </p>

        {/* Email Input */}
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="space-y-8 flex flex-col items-center md:flex-none"
          >
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem className="gap-0 mb-[20px]">
                  <FormLabel className="text-[18px] md:text-[20px] font-medium mb-[11px] block text-textGreen font-inter text-start">
                    Email
                  </FormLabel>
                  <FormControl>
                    <Input
                      placeholder="swadhin@gmail.com"
                      {...field}
                      className="md:w-[534px] md:h-[60px] w-[350px] h-[55px] px-[13.08px] !text-[20px] text-textGreen placeholder:text-placeholder placeholder:text-[17.44px] border-none focus:border-blue-500 focus:!border-none
                  bg-white focus-visible:ring-0 font-inter rounded-[4px] placeholder:font-normal"
                    />
                  </FormControl>

                  <FormMessage />
                </FormItem>
              )}
            />

            <Button
              type="submit"
              className="md:w-[534px] md:h-[60px] w-[350px] h-[55px] font-lato text-[20px] md:text-[24px] bg-lightGreen hover:bg-[#79c491] active:bg-[#4fa56b] transition-colors rounded-[4px] mt-[11px] mb-0"
            >
              Send OTP
            </Button>
          </form>
        </Form>
      </div>
    </div>
  );
};

export default ForgotPass;
