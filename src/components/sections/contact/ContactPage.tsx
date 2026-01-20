'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState, useCallback } from 'react';
import { useForm } from 'react-hook-form';
import axios from 'axios';
import dynamic from 'next/dynamic';
import PhoneInput from 'react-phone-input-2';
import 'react-phone-input-2/lib/style.css'; // required styles for react-phone-input-2

// Lazy load Turnstile for performance (LCP friendly)
const Turnstile = dynamic(() => import('react-turnstile'), { ssr: false });

// Regex validations
const regexExpression = {
  name: /^[a-zA-Z ]{2,30}$/,
  email: /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/,
  phone: /^([+]?[\s0-9]+)?(\d{3}|[(]?[0-9]+[)])?([-]?[\s]?[0-9])+$/,
};

type FormValues = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  message: string;
  agree: boolean;
};

export default function ContactPage() {
  const [status, setStatus] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors, isSubmitting },
    setError,
    clearErrors,
  } = useForm<FormValues>({
    mode: 'onBlur',
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      message: '',
      agree: false,
    },
  });

  const validateField = useCallback((name: string, value: string | boolean) => {
    switch (name) {
      case 'firstName':
      case 'lastName':
        if (!value || (typeof value === 'string' && !regexExpression.name.test(value))) {
          return 'Must be 2-30 letters only';
        }
        break;
      case 'email':
        if (!value || (typeof value === 'string' && !regexExpression.email.test(value))) {
          return 'Please enter a valid email';
        }
        break;
      case 'phone':
        if (!value || (typeof value === 'string' && !regexExpression.phone.test(value))) {
          return 'Please enter a valid phone number';
        }
        break;
      case 'message':
        if (!value || (typeof value === 'string' && value.length < 5)) {
          return 'Message must be at least 5 characters';
        }
        break;
      case 'agree':
        if (!value) {
          return 'You must agree to the Privacy Policy';
        }
        break;
      default:
        return true;
    }
    return true;
  }, []);

  const onSubmit = useCallback(
    async (values: FormValues) => {
      // Run manual validation
      let hasError = false;
      (Object.keys(values) as Array<keyof FormValues>).forEach((key) => {
        const result = validateField(key, values[key]);
        if (result !== true) {
          setError(key, { type: 'manual', message: result as string });
          hasError = true;
        } else {
          clearErrors(key);
        }
      });

      if (hasError) return;

      if (!captchaToken) {
        setStatus({ type: 'error', message: 'Please complete the CAPTCHA.' });
        setTimeout(() => setStatus(null), 3000);
        return;
      }

      const data = {
        subject: 'New Contact Us Submission',
        name: `${values.firstName} ${values.lastName}`,
        email: values.email,
        phoneNumber: values.phone,
        description: values.message,
        captchaToken,
      };

      try {
        await axios.post(`${process.env.NEXT_PUBLIC_API_PROD}/api/contact/send`, data, {
          headers: { 'Content-Type': 'application/json' },
        });

        setStatus({ type: 'success', message: 'Your message was sent successfully!' });
        reset();
        setCaptchaToken(null);
        setTimeout(() => setStatus(null), 3000);
      } catch (err) {
        console.error('Error sending message:', err);
        setStatus({ type: 'error', message: 'There was a problem sending your message.' });
        setTimeout(() => setStatus(null), 3000);
      }
    },
    [captchaToken, reset, setError, clearErrors, validateField],
  );

  return (
    <main className="mt-[75px] flex min-h-screen items-center justify-center py-16 lg:pt-[40px] lg:pb-[110px]">
      <div className="container">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2 lg:gap-24">
          {/* Left Column - Form */}
          <div className="flex flex-col lg:pt-10">
            <p className="mb-2 text-sm text-gray-500 lg:mb-6">
              <Link href="/" className="hover:underline">
                Home
              </Link>{' '}
              / Contact
            </p>
            <h1 className="mb-6 text-4xl leading-tight font-medium text-gray-900 md:text-5xl lg:mb-16">
              Let’s Talk About <br /> Your Next-Gen Solutions
            </h1>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {/* Name Fields */}
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <input
                    {...register('firstName')}
                    placeholder="First Name"
                    className="w-full border-transparent bg-gray-100 px-5 py-3 transition-all focus:border-transparent focus:ring-2 focus:ring-black focus:outline-none"
                    aria-invalid={!!errors.firstName}
                  />
                  {errors.firstName && (
                    <div className="mt-2 text-sm text-red-700">{errors.firstName.message}</div>
                  )}
                </div>
                <div>
                  <input
                    {...register('lastName')}
                    placeholder="Last Name"
                    className="w-full border-transparent bg-gray-100 px-5 py-3 transition-all focus:border-transparent focus:ring-2 focus:ring-black focus:outline-none"
                    aria-invalid={!!errors.lastName}
                  />
                  {errors.lastName && (
                    <div className="mt-2 text-sm text-red-700">{errors.lastName.message}</div>
                  )}
                </div>
              </div>

              {/* Phone + Email */}
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <PhoneInput
                    country={'us'}
                    placeholder='+1 555 123 4567'
                    inputStyle={{
                      width: '100%',
                      backgroundColor: '#f3f3f3',
                      border: 'none',
                      padding: '16px',
                    }}
                    containerStyle={{ width: '100%' }}
                    value={watch('phone') ?? ''}
                    onChange={(value: string) => {
                      clearErrors('phone');
                      setValue('phone', value, { shouldValidate: false, shouldDirty: true });
                    }}
                    onBlur={() => {
                      const current = watch('phone') ?? '';
                      const result = validateField('phone', current);
                      if (result !== true) setError('phone', { type: 'manual', message: result });
                    }}
                    specialLabel=""
                    inputProps={{
                      name: 'phone',
                      autoComplete: 'tel',
                      'aria-label': 'Phone number',
                    }}
                  />

                  {errors.phone && (
                    <div className="mt-2 text-sm text-red-700">{errors.phone.message}</div>
                  )}
                </div>
                <div>
                  <input
                    {...register('email')}
                    placeholder="Email"
                    className="w-full border-transparent bg-gray-100 px-5 py-3 transition-all focus:border-transparent focus:ring-2 focus:ring-black focus:outline-none"
                    aria-invalid={!!errors.email}
                  />
                  {errors.email && (
                    <div className="mt-2 text-sm text-red-700">{errors.email.message}</div>
                  )}
                </div>
              </div>

              {/* Message */}
              <div>
                <textarea
                  {...register('message')}
                  placeholder="Your message"
                  rows={4}
                  className="w-full border-transparent bg-gray-100 px-5 py-3 transition-all focus:border-transparent focus:ring-2 focus:ring-black focus:outline-none"
                />
                {errors.message && (
                  <div className="mt-2 text-sm text-red-700">{errors.message.message}</div>
                )}
              </div>

              {/* Privacy Policy */}
              <div className="flex items-start gap-2 pt-2 text-sm text-gray-700">
                <input
                  {...register('agree')}
                  type="checkbox"
                  className="mt-1 h-4 w-4 cursor-pointer rounded border-transparent bg-gray-100 text-black focus:ring-black"
                />
                <label className="flex-1 cursor-pointer">
                  I have read and agree to the{' '}
                  <Link
                    href="/privacy-policy"
                    className="underline transition-colors hover:text-blue-400"
                  >
                    Privacy Policy
                  </Link>
                </label>
              </div>
              {errors.agree && (
                <div className="mt-2 text-sm text-red-700">{errors.agree.message}</div>
              )}

              {/* Turnstile CAPTCHA */}
              <div className="mt-4 w-full">
                <Turnstile
                  sitekey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || ''}
                  onVerify={(token: string) => setCaptchaToken(token)}
                  onError={() => {
                    setStatus({ type: 'error', message: 'CAPTCHA verification failed.' });
                    setTimeout(() => setStatus(null), 3000);
                  }}
                  className="cloudflare-box w-full max-w-[500px]"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-fit border border-gray-900 px-10 py-5 text-gray-900 transition-colors duration-300 hover:border-transparent hover:bg-gradient-to-r hover:from-blue-700 hover:to-blue-700 hover:text-white lg:mt-10"
                disabled={isSubmitting || !captchaToken}
              >
                {isSubmitting ? 'Sending...' : 'Send Your Message'}
              </button>

              {/* Status Message */}
              {status && (
                <div
                  className={`mt-4 p-4 text-center ${status.type === 'success'
                    ? 'bg-green-100 text-green-800'
                    : 'bg-red-100 text-red-800'
                    }`}
                  role="alert"
                >
                  <p className="text-lg">{status.message}</p>
                </div>
              )}
            </form>
          </div>

          {/* Right Column - Image + Text */}
          <div className="flex items-center justify-center py-14 lg:min-h-screen lg:p-4">
            <div className="flex h-full flex-col items-center justify-center text-center lg:items-end">
              <div className="mb-8 flex flex-col items-center text-center lg:mb-16 lg:items-end lg:text-end">
                <span className="max-w-sm leading-relaxed text-gray-700 lg:max-w-md">
                  Whether you’re evaluating emerging technologies, implementing digital solutions,
                  or seeking strategic consultation—our technology experts are here to provide
                  comprehensive guidance and support.
                </span>
              </div>

              <div className="max-w-full overflow-hidden rounded-3xl lg:w-full">
                <Image
                  src="/images/hero/contact.avif"
                  alt="A hand in a blue glove holding a solar cell"
                  width={1000}
                  height={800}
                  className="h-full w-full object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
