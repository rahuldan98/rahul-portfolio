// ===== Single source of truth for all site content =====
export const profile = {
  name: 'Rahul Dan',
  roles: ['DevOps Engineer', 'Kubestronaut', 'Kubernetes & OpenShift Specialist', 'GitOps Enthusiast'],
  tagline: 'I build reliable, automated platforms on Kubernetes and the cloud.',
  // TODO: replace with your own 2-3 line bio
  bio: [
    'DevOps Engineer with 5+ years of experience designing CI/CD pipelines and running containerized workloads on Kubernetes, OpenShift and AWS EKS.',
    'I care about automation, GitOps and making deployments fastest.',
    'Certified Kubestronaut, always learning and sharing knowledge of cloud-native practices',
  ],
  email: 'rahuldan98@gmail.com',
  linkedin: 'https://www.linkedin.com/in/rahuldan98/',
  github: 'https://github.com/rahuldan98',
};

// TODO: levels are placeholders, set them to what you're comfortable showing.
export const skills = [
  { name: 'Kubernetes', level: 92 },
  { name: 'Docker', level: 90 },
  { name: 'OpenShift', level: 85 },
  { name: 'GitHub Actions', level: 85},
  { name: 'AWS / EKS', level: 85 },
  { name: 'CI/CD', level: 88 },
  { name: 'GitOps / ArgoCD', level: 85 },
  { name: 'Linux', level: 85 },
  { name: 'GitHub / Bitbucket', level: 88 },
];

export const certifications = [
  { name: 'Kubestronaut', desc: 'CNCF — holder of all five Kubernetes certifications.' },
];

// TODO: replace with your real projects
export const projects = [
  {
    title: 'TODO: GitOps Platform',
    desc: 'Describe the project: what problem it solved and the impact.',
    tags: ['ArgoCD', 'Kubernetes', 'GitOps'],
    github: 'https://github.com/rahuldan98',
    live: '',
  },
  {
    title: 'TODO: CI/CD Pipeline Framework',
    desc: 'Describe the project: reusable pipelines across teams, build times, etc.',
    tags: ['GitHub Actions', 'Bitbucket', 'Docker'],
    github: 'https://github.com/rahuldan98',
    live: '',
  },
  {
    title: 'TODO: EKS Infrastructure',
    desc: 'Describe the project: cluster design, scaling, observability, cost.',
    tags: ['AWS', 'EKS', 'OpenShift'],
    github: 'https://github.com/rahuldan98',
    live: '',
  },
];

export const experience = [
  {
    company: 'Accenture',
    role: 'Senior DevOps Engineer',
    period: 'Jul 2026 – Present',
    points: ['Build CICD pipeline with Github Actions for integrations and deployment docker based containerized application in EKS',
	    'TODO: add highlight #2'],
  },
  {
    company: 'Amdocs',
    role: 'DevOps Engineer',
    period: '2021 – Jul 2026',
    points: [
      'Migrated applications to AWS EKS with zero-downtime using IAM & VPC best practices.',
      'Managed & optimized EKS clusters — node hardening, IAM tuning, and high availability.',
      'Built CI/CD pipelines with Jenkins & Bitbucket for automated build, test & deploy workflows.',
      'Automated incident ticketing by integrating Python/Shell scripts with ServiceNow & Jenkins APIs.',
      'Deployed Prometheus, Grafana, ELK stack for real-time observability and proactive alerting.',
      'Led production incident RCAs and applied preventive controls to improve system resilience.',
      'Implemented GitOps workflows using ArgoCD for declarative, automated Kubernetes deployments.',
    ],
  },
];
