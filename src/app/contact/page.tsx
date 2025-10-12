import ContactPage from '@/components/sections/contact/ContactPage';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact | UNILAW Technologies',
  description:
    'Get in touch with UNILAW Technologies for expert IT solutions and services. We are here to help you with your technology needs.',
  alternates: {
    canonical: 'https://unilawtech.com/contact',
  },
};

export default function Contactus() {
  return (
    <>
      <ContactPage />
    </>
  );
}
