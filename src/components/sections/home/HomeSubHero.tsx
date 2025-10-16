import Link from 'next/link';
import Image from 'next/image';

export default function HomeSubHero() {
  const features = [
    {
      icon: '/icons/home/automation.png',
      title: 'Intelligent Automation',
      description:
        'Automate repetitive workflows with AI to increase efficiency, minimize errors, and accelerate business performance.',
      link: 'Learn More',
    },
    {
      icon: '/icons/home/aiintegration.png',
      title: 'AI-Powered Solutions',
      description:
        'Create tailored AI solutions that optimize processes, enhance insights, and improve strategic business outcomes effectively.',
      link: 'Learn More',
    },
    {
      icon: '/icons/home/insight.png',
      title: 'Cloud Intelligence',
      description:
        'Utilize cloud-native intelligence to unify data, boost agility, and deliver scalable, secure digital transformation.',
      link: 'Learn More',
    },
  ];

  return (
    <div className="overflow-hidden bg-[radial-gradient(circle_at_25%_25%,_#0d3a5c,_#000334),radial-gradient(circle_at_75%_75%,_#000334,_#0d3a5c)] py-16 text-white bg-blend-overlay lg:pt-[100px] lg:pb-[110px]">
      <div className="container">
        <div className="mb-10 flex w-full flex-col lg:mb-24">
          <h1 >Unilaw Technologies</h1>
          <h1 >Driving smarter business solutions</h1>
        </div>

        {/* Features Grid */}
        <div className="grid gap-20 md:grid-cols-3 md:gap-10 lg:gap-20">
          {features.map((feature, index) => {
            return (
              <div key={index} className="group flex flex-col">
                {/* Icon */}
                <div className="mb-6">
                  <div className="relative flex h-10 w-10 items-center justify-center lg:h-12 lg:w-12">
                    <Image
                      src={feature.icon}
                      alt={'icon'}
                      className="object-cover"
                      fill
                      sizes="100vw"
                    />
                  </div>
                </div>
                <h4 className="mb-4">{feature.title}</h4>
                <span className=" text-gray-430 mb-4 lg:mb-6">{feature.description}</span>
                <Link
                  href="/contact"
                  className="inline-flex items-center font-medium text-white transition-colors hover:text-blue-600"
                >
                  {feature.link}
                  <svg
                    className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
