import { LogoLoopWrapper } from '@/components/common/LogoLoop';

export default function HomeTechstack() {
  const frontendLogos = [
    {
      src: '/icons/techstack/React.svg',
      alt: 'React',
      title: 'React',
      href: 'https://react.dev',
    },
    {
      src: '/icons/techstack/Next.js.svg',
      alt: 'Next.js',
      title: 'Next.js',
      href: 'https://nextjs.org',
    },
    {
      src: '/icons/techstack/Angular.svg',
      alt: 'Angular',
      title: 'Angular',
      href: 'https://angular.io',
    },
    {
      src: '/icons/techstack/Flutter.svg',
      alt: 'Flutter',
      title: 'Flutter',
      href: 'https://flutter.dev',
    },
    {
      src: '/icons/techstack/JavaScript.svg',
      alt: 'JavaScript',
      title: 'JavaScript',
      href: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript',
    },
    {
      src: '/icons/techstack/TypeScript.svg',
      alt: 'TypeScript',
      title: 'TypeScript',
      href: 'https://www.typescriptlang.org',
    },
    {
      src: '/icons/techstack/Wordpress.svg',
      alt: 'WordPress',
      title: 'WordPress',
      href: 'https://wordPress.org',
    },
    {
      src: '/icons/techstack/Magneto.svg',
      alt: 'Magento',
      title: 'Magento',
      href: 'https://magento.com',
    },
    {
      src: '/icons/techstack/Node.js.svg',
      alt: 'Node.js',
      title: 'Node.js',
      href: 'https://nodejs.org',
    },
    {
      src: '/icons/techstack/Python.svg',
      alt: 'Python',
      title: 'Python',
      href: 'https://www.python.org',
    },
    {
      src: '/icons/techstack/Spring.svg',
      alt: 'Spring',
      title: 'Spring',
      href: 'https://spring.io',
    },
    {
      src: '/icons/techstack/AWS.svg',
      alt: 'AWS',
      title: 'Amazon Web Services',
      href: 'https://aws.amazon.com',
    },
    {
      src: '/icons/techstack/Azure.svg',
      alt: 'Azure',
      title: 'Microsoft Azure',
      href: 'https://azure.microsoft.com',
    },
    {
      src: '/icons/techstack/GoogleCloud.svg',
      alt: 'Google Cloud',
      title: 'Google Cloud Platform',
      href: 'https://cloud.google.com',
    },
    {
      src: '/icons/techstack/Docker.svg',
      alt: 'Docker',
      title: 'Docker',
      href: 'https://www.docker.com',
    },
    {
      src: '/icons/techstack/Kubernetes.svg',
      alt: 'Kubernetes',
      title: 'Kubernetes',
      href: 'https://kubernetes.io',
    },
    {
      src: '/icons/techstack/Firebase.svg',
      alt: 'Firebase',
      title: 'Firebase',
      href: 'https://firebase.google.com',
    },
    {
      src: '/icons/techstack/MongoDB.svg',
      alt: 'MongoDB',
      title: 'MongoDB',
      href: 'https://www.mongodb.com',
    },
    {
      src: '/icons/techstack/MySQL.svg',
      alt: 'MySQL',
      title: 'MySQL',
      href: 'https://www.mysql.com',
    },
    {
      src: '/icons/techstack/PostgresSQL.svg',
      alt: 'PostgreSQL',
      title: 'PostgreSQL',
      href: 'https://www.postgresql.org',
    },
    {
      src: '/icons/techstack/NGINX.svg',
      alt: 'NGINX',
      title: 'NGINX',
      href: 'https://www.nginx.com',
    },
    {
      src: '/icons/techstack/Jenkins.svg',
      alt: 'Jenkins',
      title: 'Jenkins',
      href: 'https://www.jenkins.io',
    },
    {
      src: '/icons/techstack/Terraform.svg',
      alt: 'Terraform',
      title: 'Terraform',
      href: 'https://www.terraform.io',
    },
    {
      src: '/icons/techstack/Grafana.svg',
      alt: 'Grafana',
      title: 'Grafana',
      href: 'https://grafana.com',
    },
    {
      src: '/icons/techstack/Linux.svg',
      alt: 'Linux',
      title: 'Linux',
      href: 'https://www.linux.org',
    },
  ];

  return (
    <div className="lg:py-16 py-5 w-full">
      <div className="container">
        <LogoLoopWrapper
          logos={frontendLogos}
          speed={40}
          direction="left"
          logoHeight={50}
          gap={70}
          pauseOnHover
          scaleOnHover
          fadeOut
          fadeOutColor="#ffffff"
        />
      </div>
    </div>
  );
}
