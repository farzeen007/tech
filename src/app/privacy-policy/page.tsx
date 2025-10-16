import React from 'react';

const privacySections = [
  { id: 'pp-data-we-collect', title: '1. Data We Collect' },
  { id: 'pp-how-we-collect', title: '2. How We Collect Your Personal Data' },
  { id: 'pp-purpose-of-use', title: '3. Purpose of Data Use' },
  { id: 'pp-cookies', title: '4. Cookies & Similar Technologies' },
  { id: 'pp-opting-out', title: '5. Opting Out' },
  { id: 'pp-how-we-use', title: '6. How We Use Your Data' },
  { id: 'pp-data-security', title: '7. Data Security' },
  { id: 'pp-your-rights', title: '8. Your Rights & Access' },
  { id: 'pp-grievance', title: '9. Grievance Redressal' },
  { id: 'pp-changes', title: '10. Changes to This Policy' },
  { id: 'pp-contact', title: 'Contact Details' },
];

const termsSections = [
  { id: 'tc-intro', title: '1. Introduction' },
  { id: 'tc-services', title: '2. Services Provided' },
  { id: 'tc-user-responsibilities', title: '3. User Responsibilities' },
  { id: 'tc-ip', title: '4. Intellectual Property' },
  { id: 'tc-liability', title: '5. Limitation of Liability' },
  { id: 'tc-privacy-policy', title: '6. Privacy Policy' },
  { id: 'tc-modifications', title: '7. Modifications' },
  { id: 'tc-law', title: '8. Governing Law' },
];

const Page: React.FC = () => {
  return (
    <div className="mx-auto max-w-5xl scroll-smooth px-4 py-16 text-gray-800 lg:pt-[100px] lg:pb-[110px]">
      {/* Top Section */}
      <div className="mb-10 flex flex-col items-center text-center lg:mb-20">
        <h1 className="medium mb-4">UNILAW Global Private LTD</h1>
      </div>

      {/* Main Layout */}
      <div className="gap-10 lg:grid lg:grid-cols-3 lg:gap-20">
        {/* Content */}
        <div className="space-y-12 lg:col-span-2">
          {/* Privacy Policy */}
          <section id="pp-effective-date" className="space-y-4">
            <h3 className="medium">Privacy Policy </h3>
            {/* <p>
              <strong>Effective Date:</strong> 26-09-2025
            </p> */}
            <p>
              This Privacy Policy outlines the privacy and data protection principles followed by
              UNILAW Global Private LTD and its affiliates regarding the collection, use, sharing,
              and processing of personal information obtained through the use of this website{' '}
              <a
                href="https://unilawtech.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline"
              >
                https://unilawtech.com/
              </a>
              . It applies to visitors, prospective and existing customers, suppliers, business
              partners, agents, and their representatives.
            </p>
          </section>

          <section id="pp-data-we-collect" className="space-y-2">
            <h5 className="medium">1. Data We Collect</h5>
            <p>
              We may collect, use, store, and transfer different kinds of personal data, including:
            </p>
            <ul className="ml-6 list-disc space-y-1">
              <li>
                <p>
                  <strong>Identity Data: </strong> First name, last name, username or similar
                  identifier, and title.
                </p>
              </li>
              <li>
                <p>
                  <strong>Contact Data: </strong> Billing address, email address, and telephone
                  numbers
                </p>
              </li>
              <li>
                <p>
                  <strong>Usage Data: </strong> Information about how you use our website, products,
                  and services.
                </p>
              </li>
              <li>
                <p>
                  <strong>Content Data: </strong> Any content you upload to the site (such as
                  comments, text, or images) that contains personal information.
                </p>
              </li>
            </ul>
          </section>

          <section id="pp-how-we-collect" className="space-y-2">
            <h5 className="medium">2. How We Collect Your Personal Data</h5>
            <ul className="ml-6 list-disc space-y-1">
              <li>
                <p>
                  <strong>Direct Interactions: </strong>You may provide Identity and Contact Data by
                  filling in forms, corresponding with us by email, phone, or other means.
                </p>
              </li>
              <li>
                <p>
                  <strong>Data You Upload: </strong> You may upload Content Data when using our
                  services
                </p>
              </li>
              <li>
                <p>
                  <strong>Third Parties & Public Sources:</strong>{' '}
                  <ul className="mt-1 ml-6 list-disc">
                    <li>
                      Technical Data from analytics providers, advertising networks, and search
                      information providers.
                    </li>
                    <li>
                      Identity, Profile, and Contact Data from publicly available sources or
                      reputable data providers.
                    </li>
                  </ul>
                </p>
              </li>
            </ul>
          </section>

          <section id="pp-purpose-of-use" className="space-y-2">
            <h5 className="medium">3. Purpose of Data Use</h5>
            <p>We collect and process personal information for purposes such as:</p>
            <ul className="ml-6 list-disc space-y-1">
              <li>
                <p>Processing service requests or orders.</p>
              </li>
              <li>
                <p>Corresponding with you and providing subscriptions or updates.</p>
              </li>
              <li>
                <p>Considering applications for employment.</p>
              </li>
              <li>
                <p>Improving the accuracy and completeness of data to enhance user experience.</p>
              </li>
              <li>
                <p>Analyzing site usage through cookies and related technologies.</p>
              </li>
              <li>
                <p>Improving the accuracy and completeness of data to enhance user experience.</p>
              </li>
            </ul>
          </section>

          <section id="pp-cookies" className="space-y-2">
            <h5 className="medium">4. Cookies & Similar Technologies</h5>
            <p>Our website uses cookies—small text files stored on your device—to:</p>
            <ul className="ml-6 list-disc space-y-1">
              <li>
                <p>Customize content and advertising.</p>
              </li>
              <li>
                <p>Provide social media features.</p>
              </li>
              <li>
                <p>Analyze traffic and improve site performance.</p>
              </li>
            </ul>
            <p>
              We may share limited, anonymized cookie data with trusted social media, advertising,
              and analytics partners. You can manage or disable cookies in your browser settings,
              though some site functions may be affected.
            </p>
          </section>

          <section id="pp-opting-out" className="space-y-2">
            <h5 className="medium">5. Opting Out</h5>
            <ul className="ml-6 list-disc space-y-1">
              <li>
                <p>
                  You can stop receiving marketing emails at any time by using the unsubscribe link
                  in our emails or contacting us directly.
                </p>
              </li>
              <li>
                <p>
                  You may turn off cookies in your browser or inform us that you do not want your
                  data used for further marketing communication
                </p>
              </li>
            </ul>
          </section>

          <section id="pp-how-we-use" className="space-y-2">
            <h5 className="medium">6. How We Use Your Data</h5>
            <p>Your information is used only to:</p>
            <ul className="ml-6 list-disc space-y-1">
              <li>
                <p>Fulfill service requests and deliver solutions.</p>
              </li>
              <li>
                <p>Contact you for surveys, feedback, or specific transactions.</p>
              </li>
              <li>
                <p>Support products or services you have obtained from us.</p>
              </li>
              <li>
                <p>Personalize your browsing experience and improve navigation.</p>
              </li>
            </ul>
            <p>
              We do not sell your information to third parties and will share it only if legally
              required.
            </p>
          </section>

          <section id="pp-data-security" className="space-y-2">
            <h5 className="medium">7. Data Security</h5>
            <p>
              We implement industry-standard security measures to prevent unauthorized access,
              alteration, disclosure, or loss of personal data. Procedures are in place to manage
              any suspected breach, and we will notify you and applicable regulators where legally
              required.
            </p>
          </section>

          <section id="pp-your-rights" className="space-y-2">
            <h5 className="medium">8. Your Rights & Access</h5>
            <p>
              To confirm your identity and protect your information, we may request specific details
              when you seek access or changes to your personal data. We aim to respond to legitimate
              requests within 2–3 business days, and we will notify you if additional time is
              required.
            </p>
          </section>

          <section id="pp-grievance" className="space-y-2">
            <h5 className="medium">9. Grievance Redressal</h5>
            <p>
              If you have questions or complaints about the processing of your information, please
              contact us. We will address your concerns as quickly as possible.
            </p>
          </section>

          <section id="pp-changes" className="space-y-2">
            <h5 className="medium">9. Grievance Redressal</h5>
            <p>
              <strong> UNILAW Global Private LTD</strong> may update this Privacy Policy
              periodically to reflect changes in practices or legal requirements. Updates will be
              posted on this page with the revised effective date.
            </p>
          </section>

          {/* Terms & Conditions sections */}
          <h3 className="medium mt-10 lg:mt-30">Terms and Conditions</h3>
          <section id="tc-intro" className="space-y-2">
            <h5 className="medium">1. Introduction</h5>
            <p>
              Welcome to <strong>UNILAW Global Private LTD</strong>. By accessing or using our
              website services, you agree to comply with these Terms and Conditions. Please read
              them carefully.
            </p>
          </section>
          <section id="tc-services" className="space-y-2">
            <h5 className="medium">2. Services Provided</h5>
            <p>
              <strong>UNILAW Global Private LTD</strong> provides IT solutions, including cloud
              migration, mobile and web application development, software solutions, and consulting
              services. All services are subject to applicable laws and these Terms.
            </p>
          </section>
          <section id="tc-user-responsibilities" className="space-y-2">
            <h5 className="medium">3. User Responsibilities</h5>
            <ul className="ml-6 list-disc space-y-1">
              <li>
                <p>Users must provide accurate information when requesting services.</p>
              </li>
              <li>
                <p>
                  Users agree not to misuse our services, upload harmful content, or violate any
                  laws.
                </p>
              </li>
            </ul>
          </section>
          <section id="tc-ip" className="space-y-2">
            <h5 className="medium">4. Intellectual Property</h5>
            <ul className="ml-6 list-disc space-y-1">
              <li>
                <p>
                  All content, software, and materials on UNILAW Global Private LTD platforms are owned by
                  us or our partners.
                </p>
              </li>
              <li>
                <p>
                  Users may not copy, distribute, or use our intellectual property without explicit
                  permission.
                </p>
              </li>
            </ul>
          </section>
          <section id="tc-liability" className="space-y-2">
            <h5 className="medium">5. Limitation of Liability</h5>
            <p>
              {' '}
              <strong>UNILAW Global Private LTD</strong> is not liable for:
            </p>
            <ul className="ml-6 list-disc space-y-1">
              <li>
                <p>Any direct, indirect, or consequential damages arising from service use.</p>
              </li>
              <li>
                <p>Data loss, errors, or service interruptions beyond our control.</p>
              </li>
            </ul>
          </section>
          <section id="tc-privacy-policy" className="space-y-2">
            <h5 className="medium">6. Privacy Policy</h5>
            <p>
              Your use of our services is also governed by our Privacy Policy, which explains how we
              collect, use, and protect your information.
            </p>
          </section>
          <section id="tc-modifications" className="space-y-2">
            <h5 className="medium">7. Modifications</h5>
            <p>
              We may update these Terms periodically. Users are encouraged to review them regularly.
              Continued use constitutes acceptance of changes.
            </p>
          </section>
          <section id="tc-law" className="space-y-2">
            <h5 className="medium">8. Governing Law</h5>
            <p>
              These Terms are governed by the laws of India, and disputes will be subject to the
              exclusive jurisdiction of local courts.
            </p>
          </section>
          <section id="pp-contact" className="space-y-2">
            <h5 className="medium">Contact Details</h5>
            <p>
              UNILAW Global Private LTD <br />
              Website:{' '}
              <a href="https://unilawtech.com/" className="text-blue-600 hover:underline">
                https://unilawtech.com/
              </a>
              <br />
              Email: info@unilawtech.com
              <br />
              Address: 15 Burchards St. N, Edison,
              <br /> NJ 08837, <br />
              United States
            </p>
          </section>
        </div>

        {/* Navigation Sidebar */}
        <aside className="sticky top-24 hidden h-fit px-6 py-4 lg:block">
          {/* <h3 className="medium mb-3">Navigation</h3> */}
          <ul className="space-y-2">
            <li>
              <h6>Privacy Policy</h6>
              <ul className="mt-1 ml-4 space-y-1">
                {privacySections.map((section) => (
                  <li key={section.id}>
                    <a href={`#${section.id}`} className="medium text-gray-900 hover:underline">
                      <p>{section.title}</p>
                    </a>
                  </li>
                ))}
              </ul>
            </li>
            <li className="mt-3">
              <h6>Terms & Conditions</h6>
              <ul className="mt-1 ml-4 space-y-1">
                {termsSections.map((section) => (
                  <li key={section.id}>
                    <a href={`#${section.id}`} className="text-sm text-gray-900 hover:underline">
                      <p>{section.title}</p>
                    </a>
                  </li>
                ))}
              </ul>
            </li>
          </ul>
        </aside>
      </div>
    </div>
  );
};

export default Page;
