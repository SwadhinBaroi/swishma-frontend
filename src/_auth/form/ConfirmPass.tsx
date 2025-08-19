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
import { Link, useNavigate } from 'react-router';
import { Checkbox } from '@/components/ui/checkbox';

const formSchema = z
  .object({
    password: z.string().min(6, {
      message: 'Password must be at least 6 characters.',
    }),
    confirmPassword: z.string().min(6, {
      message: 'Please confirm your password.',
    }),
    checked: z.boolean().optional(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ['confirmPassword'],
    message: 'Passwords do not match.',
    checked: false,
  });

const ConfirmPass = () => {
  const navigate = useNavigate();

  // 1. Define your form.
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      password: '',
      confirmPassword: '',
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
          src="/assets/icons/verified.svg"
          alt="Postbox"
          className="w-[145px] h-[145px] md:w-[156px] md:h-[156px] mb-8"
        />

        {/* Heading */}
        <h2 className="text-[30px] md:text-[40px] font-bold font-inter text-textDarkGreen mb-2">
          Hello Swadhin
        </h2>

        {/* Description */}
        <p className="text-[18px] md:text-[20px] font-normal font-lato text-textLightGreen mb-11">
          Welcome Back!
        </p>

        {/* Email Input */}
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="space-y-8 flex flex-col items-center md:flex-none"
          >
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => {
                const [showPassword, setShowPassword] = useState(false);

                return (
                  <FormItem className="gap-0 mb-[20px]">
                    <FormLabel className="text-[18px] md:text-[20px] font-medium mb-[11px] block text-textGreen font-inter text-start">
                      Password
                    </FormLabel>

                    <div className="relative">
                      <FormControl>
                        <Input
                          type={showPassword ? 'text' : 'password'}
                          placeholder="@#*%"
                          {...field}
                          className="md:w-[534px] md:h-[60px] w-[350px] h-[55px] px-[13.08px] pr-[45px] !text-[20px] text-textGreen placeholder:text-placeholder placeholder:text-[17.44px] border-none focus:border-blue-500 focus:!border-none bg-white focus-visible:ring-0 font-inter rounded-[4px] placeholder:font-normal"
                        />
                      </FormControl>

                      {/* Eye Icon */}
                      <button
                        type="button"
                        onClick={() => setShowPassword((prev) => !prev)}
                        className="absolute top-1/2 right-[14.17px] transform -translate-y-1/2 pr-1 pl-[15px] py-1 border-l border-icons"
                      >
                        <img
                          src="/assets/icons/aiFillEye.svg"
                          alt="Toggle password visibility"
                          className="h-[28px] w-[28px] md:h-[30px] md:w-[30px]"
                        />
                      </button>
                    </div>

                    <FormMessage />
                  </FormItem>
                );
              }}
            />
            <FormField
              control={form.control}
              name="confirmPassword"
              render={({ field }) => {
                const [showConfirmPassword, setShowConfirmPassword] =
                  useState(false);

                return (
                  <FormItem className="gap-0 mb-[18px]">
                    <FormLabel className="text-[18px] md:text-[20px] font-medium mb-[11px] block text-textGreen font-inter text-start">
                      Confirm Password
                    </FormLabel>

                    <div className="relative">
                      <FormControl>
                        <Input
                          type={showConfirmPassword ? 'text' : 'password'}
                          placeholder="@#*%"
                          {...field}
                          className="md:w-[534px] md:h-[60px] w-[350px] h-[55px] px-[13.08px] pr-[45px] !text-[20px] text-textGreen placeholder:text-placeholder placeholder:text-[17.44px] border-none focus:border-blue-500 focus:!border-none bg-white focus-visible:ring-0 font-inter rounded-[4px] placeholder:font-normal"
                        />
                      </FormControl>

                      {/* Eye Icon */}
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword((prev) => !prev)}
                        className="absolute top-1/2 right-[14.17px] transform -translate-y-1/2 pr-1 pl-[15px] py-1 border-l border-icons"
                      >
                        <img
                          src="/assets/icons/aiFillEye.svg"
                          alt="Toggle password visibility"
                          className="h-[28px] w-[28px] md:h-[30px] md:w-[30px]"
                        />
                      </button>
                    </div>

                    <FormMessage />
                  </FormItem>
                );
              }}
            />
            <div className="w-full">
              <FormField
                control={form.control}
                name="checked"
                render={({ field }) => (
                  <FormItem className="flex items-center space-x-2 mb-3">
                    <FormControl>
                      <Checkbox
                        checked={field.value}
                        onCheckedChange={field.onChange}
                        id="remember"
                        className="border-[#057029] data-[state=checked]:bg-[#057029] data-[state=checked]:border-[#057029] bg-textWhite !rounded-[2px] h-4 w-4 mr-0"
                      />
                    </FormControl>
                    <FormLabel
                      htmlFor="remember"
                      className="font-lato font-normal text-[15px] md:text-[16px] text-[#057029]"
                    >
                      Remember me
                    </FormLabel>
                  </FormItem>
                )}
              />
            </div>

            <Button
              type="submit"
              className="md:w-[534px] md:h-[60px] w-[350px] h-[55px] font-lato text-[20px] md:text-[24px] bg-lightGreen hover:bg-[#79c491] active:bg-[#4fa56b] transition-colors rounded-[4px] mb-0"
            >
              Done
            </Button>
          </form>
        </Form>
      </div>
    </div>
  );
};

export default ConfirmPass;
