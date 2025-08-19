import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';

const formSchema = z
  .object({
    firstName: z.string().min(2, {
      message: 'First name must be at least 2 characters.',
    }),
    surname: z.string().min(2, {
      message: 'Surname must be at least 2 characters.',
    }),
    email: z.string().email({
      message: 'Please enter a valid email address.',
    }),
    telephone: z
      .string()
      .min(10, { message: 'Telephone number must be at least 10 digits.' })
      .regex(/^\d+$/, { message: 'Telephone must contain only numbers.' }),
    password: z.string().min(6, {
      message: 'Password must be at least 6 characters.',
    }),
    confirmPassword: z.string().min(6, {
      message: 'Please confirm your password.',
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ['confirmPassword'],
    message: 'Passwords do not match.',
  });

const SignForms = () => {
  // 1. Define your form.
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      firstName: '',
      surname: '',
      email: '',
      telephone: '',
      password: '',
      confirmPassword: '',
    },
  });

  // 2. Define a submit handler.
  function onSubmit(values: z.infer<typeof formSchema>) {
    // Do something with the form values.
    // ✅ This will be type-safe and validated.
    console.log(values);
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="space-y-8 flex flex-col items-center md:flex-none"
      >
        <FormField
          control={form.control}
          name="firstName"
          render={({ field }) => (
            <FormItem className="gap-0 mb-[20px]">
              <FormLabel className="text-[18px] md:text-[20px] font-medium mb-[11px] block text-textGreen font-inter">
                First Name
              </FormLabel>
              <FormControl>
                <Input
                  placeholder="Swadhin"
                  {...field}
                  className=" md:w-[534px] md:h-[60px] w-[350px] h-[55px] px-[13.08px] !text-[20px] text-textGreen placeholder:text-placeholder placeholder:text-[17.44px] border-none focus:border-blue-500 focus:!border-none
                  bg-white focus-visible:ring-0 font-inter rounded-[4px] placeholder:font-normal"
                />
              </FormControl>

              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="surname"
          render={({ field }) => (
            <FormItem className="gap-0 mb-[20px]">
              <FormLabel className="text-[18px] md:text-[20px] font-medium mb-[11px] block text-textGreen font-inter">
                Surname
              </FormLabel>
              <FormControl>
                <Input
                  placeholder="Baroi"
                  {...field}
                  className="md:w-[534px] md:h-[60px] w-[350px] h-[55px] px-[13.08px] !text-[20px] text-textGreen placeholder:text-placeholder placeholder:text-[17.44px] border-none focus:border-blue-500 focus:!border-none
                  bg-white focus-visible:ring-0 font-inter rounded-[4px] placeholder:font-normal"
                />
              </FormControl>

              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem className="gap-0 mb-[20px]">
              <FormLabel className="text-[18px] md:text-[20px] font-medium mb-[11px] block text-textGreen font-inter">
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
        <FormField
          control={form.control}
          name="telephone"
          render={({ field }) => (
            <FormItem className="gap-0 mb-[20px]">
              <FormLabel className="text-[18px] md:text-[20px] font-medium mb-[11px] block text-textGreen font-inter">
                Telephone
              </FormLabel>
              <FormControl>
                <Input
                  placeholder="+1234 567890"
                  {...field}
                  className="md:w-[534px] md:h-[60px] w-[350px] h-[55px] px-[13.08px] !text-[20px] text-textGreen placeholder:text-placeholder placeholder:text-[17.44px] border-none focus:border-blue-500 focus:!border-none
                  bg-white focus-visible:ring-0 font-inter rounded-[4px] placeholder:font-normal"
                />
              </FormControl>

              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="password"
          render={({ field }) => {
            const [showPassword, setShowPassword] = useState(false);

            return (
              <FormItem className="gap-0 mb-[20px]">
                <FormLabel className="text-[18px] md:text-[20px] font-medium mb-[11px] block text-textGreen font-inter">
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
              <FormItem className="gap-0 mb-[20px]">
                <FormLabel className="text-[18px] md:text-[20px] font-medium mb-[11px] block text-textGreen font-inter">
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
        <Button
          type="submit"
          className="md:w-[534px] md:h-[60px] w-[350px] h-[55px] mb-0 font-lato text-[20px] md:text-[24px] bg-lightGreen hover:bg-[#79c491] active:bg-[#4fa56b] transition-colors rounded-[4px] mt-[11px]"
        >
          Register
        </Button>

        <div className="flex items-center justify-center md:w-[534px] w-[350px] mt-8 mb-5">
          <div className="flex-grow h-px bg-lightGreen" />
          <span className="px-4 text-lightGreen text-[18px] md:text-[20px] font-inter font-medium">
            OR
          </span>
          <div className="flex-grow h-px bg-lightGreen" />
        </div>

        <Button
          type="button"
          className="md:w-[534px] md:h-[60px] w-[350px] h-[55px] border rounded-full border-gray-300 bg-transparent text-[17px] md:text-[18px] font-inter font-medium text-textGreen flex items-center justify-center gap-3 hover:bg-textWhite transition-colors mb-5"
        >
          <img
            src="/assets/icons/google.svg" // Add your Google icon to /public or adjust path
            alt="Google"
            className="w-[28px] h-[28px] md:w-[30px] md:h-[30px]"
          />
          Continue with Google
        </Button>
      </form>
    </Form>
  );
};

export default SignForms;
