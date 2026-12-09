import { addDays, format, subDays } from 'date-fns'
import type { ApplicationInput, Profile } from './types'

const d = (daysAgo: number) => format(subDays(new Date(), daysAgo), 'yyyy-MM-dd')
const ahead = (days: number) => format(addDays(new Date(), days), 'yyyy-MM-dd')

export function seedProfile(): Profile {
  return {
    fullName: 'Aarav Sharma',
    headline: 'Senior Frontend Engineer · Design Systems',
    skills: [
      'React',
      'TypeScript',
      'Next.js',
      'Node.js',
      'GraphQL',
      'Tailwind CSS',
      'Design Systems',
      'Accessibility',
      'Jest',
      'Playwright',
      'CI/CD',
      'Figma',
      'JavaScript',
      'CSS',
      'HTML',
      'REST APIs',
      'Git',
      'Agile',
    ],
    resumeText: `Senior frontend engineer with 7 years of experience building performant, accessible web applications for Indian fintech and e-commerce companies. Currently at a Series B payments startup in Bengaluru, where I lead the design system team and ship customer-facing dashboards in React and TypeScript used by 4 million merchants. Previously built high-traffic storefronts with Next.js, GraphQL, and Node.js.

Highlights: cut dashboard load time by 42% through code splitting and caching; led migration to a token-based design system adopted by 6 product teams; mentored 4 engineers; drove WCAG 2.2 AA compliance across the platform.

Skills: React, TypeScript, Next.js, Node.js, GraphQL, Tailwind CSS, design systems, testing with Jest and Playwright, accessibility, CI/CD, Figma.`,
  }
}

const RAZORPAY_JD = `Senior Frontend Engineer — Payments Dashboard

Razorpay builds the payments infrastructure behind millions of Indian businesses. We're looking for a Senior Frontend Engineer to own the merchant dashboard experience end to end.

What you'll do
- Design and ship user-facing features with React and TypeScript
- Build with strong attention to accessibility, performance, and design systems
- Partner with design and product to turn ambiguity into polished, intuitive flows
- Improve our component library and frontend platform used by 200+ engineers

What we're looking for
- 5+ years of professional frontend experience
- Deep expertise in React, TypeScript, and modern CSS
- Experience with testing (Jest, Testing Library) and CI/CD
- Strong communication and cross-functional collaboration skills
- Experience with GraphQL APIs a plus

Compensation: ₹35L – ₹48L + ESOPs. Location: Bengaluru (hybrid, 3 days in office).`

const SWIGGY_JD = `Design Systems Engineer — Swiggy

Join the team that owns the primitives behind every Swiggy surface — food, Instamart and Dineout. You'll work at the intersection of design and engineering, building accessible, themable components used by hundreds of engineers across India.

Requirements
- Strong JavaScript/TypeScript and React experience
- Experience building and shipping design systems or component libraries
- Deep understanding of accessibility (WCAG), semantic HTML, and CSS architecture
- Familiarity with Storybook, visual regression testing, and design tokens
- Excellent collaboration with designers and product teams

This is a hybrid role based in Bengaluru (3 days in office).
Salary range: ₹30L – ₹42L.`

const CRED_JD = `Product Engineer — CRED

CRED is looking for product engineers to build thoughtful, delightful interfaces for India's most creditworthy users. You'll ship full-stack features and obsess over craft, motion and detail.

You may be a good fit if you have
- 4+ years shipping production web applications
- Fluency in TypeScript, React, and Node.js
- Experience with design-heavy consumer products and micro-interactions
- A product-minded approach and strong written communication
- Experience with animations or motion design a plus

Location: Bengaluru (on-site). Compensation: ₹35L – ₹55L.`

const FLIPKART_JD = `Frontend Engineer, Shopping Experience

We're hiring frontend engineers to build the next generation of Flipkart shopping experiences used by hundreds of millions of customers across India. You'll work closely with design and product in a fast-moving environment.

Responsibilities
- Build performant, accessible interfaces in React and TypeScript
- Optimise for low-end Android devices and patchy networks
- Own quality: testing, performance budgets, and observability

Qualifications
- 4+ years of frontend engineering experience
- Mastery of React, TypeScript, and modern web performance practices
- Interest in large-scale e-commerce and personalisation
- Experience with Next.js and server-side rendering is a plus

Compensation: ₹30L – ₹45L. Location: Bengaluru.`

const ZERODHA_JD = `Senior Frontend Engineer — Zerodha

Zerodha builds India's largest stock broking platform. Our product is known for simplicity and speed, and the frontend team is at the centre of that experience.

What you'll work on
- Complex, data-dense trading dashboards and workflows
- Our in-house design system and frontend platform
- Performance, accessibility, and reliability across the app

We're looking for
- 6+ years of frontend experience, ideally in fintech or SaaS
- Expert React and TypeScript skills
- Strong CSS fundamentals and experience with Tailwind CSS
- Experience with data visualisation and charting libraries
- Track record of mentoring engineers

Hybrid in Bengaluru. Base salary: ₹30L – ₹45L plus ESOPs.`

const FRESHWORKS_JD = `Product Engineer — Freshworks

You'll build product experiences across the Freshworks suite — from onboarding to analytics — with a focus on speed and craft for customers in India and abroad.

About you
- You love shipping end-to-end: React, TypeScript, Next.js, and some Node.js
- You care about design, accessibility, and performance
- You can navigate ambiguity and drive projects independently
- Bonus: experience with developer tools, SaaS or CRM products

Hybrid in Chennai. Salary: ₹28L – ₹38L.`

export function seedApplications(): ApplicationInput[] {
  return [
    {
      company: 'Razorpay',
      roleTitle: 'Software Engineer, Frontend',
      location: 'Bengaluru, Karnataka',
      workMode: 'Hybrid',
      source: 'Recruiter',
      status: 'offer',
      priority: 'High',
      salaryMin: 3500000,
      salaryMax: 4800000,
      jobUrl: 'https://razorpay.com/jobs',
      jdText: RAZORPAY_JD,
      notes: 'Offer received. Negotiating ESOPs; recruiter call scheduled.',
      appliedAt: d(65),
      nextActionAt: ahead(2),
      nextActionNote: 'Respond to offer by Friday',
      tags: ['React', 'TypeScript', 'Fintech'],
    },
    {
      company: 'Swiggy',
      roleTitle: 'Senior Frontend Engineer',
      location: 'Bengaluru, Karnataka',
      workMode: 'Hybrid',
      source: 'Referral',
      status: 'interview',
      priority: 'High',
      salaryMin: 3000000,
      salaryMax: 4200000,
      jobUrl: 'https://careers.swiggy.com',
      jdText: SWIGGY_JD,
      notes: 'Referred by Priya. Passed recruiter screen; system design next.',
      appliedAt: d(55),
      nextActionAt: ahead(3),
      nextActionNote: 'System design interview',
      tags: ['React', 'TypeScript', 'Consumer'],
    },
    {
      company: 'CRED',
      roleTitle: 'Frontend Engineer',
      location: 'Remote (India)',
      workMode: 'Remote',
      source: 'LinkedIn',
      status: 'screening',
      priority: 'Medium',
      salaryMin: 3500000,
      salaryMax: 5500000,
      jobUrl: 'https://careers.cred.club',
      jdText: CRED_JD,
      notes: 'Recruiter reached out. Call went well — take-home likely next.',
      appliedAt: d(48),
      nextActionAt: ahead(1),
      nextActionNote: 'Recruiter call #2',
      tags: ['React', 'Design Engineering'],
    },
    {
      company: 'Flipkart',
      roleTitle: 'Senior Software Engineer, Frontend',
      location: 'Bengaluru, Karnataka',
      workMode: 'Hybrid',
      source: 'Naukri',
      status: 'applied',
      priority: 'Medium',
      salaryMin: 3000000,
      salaryMax: 4500000,
      jobUrl: 'https://www.flipkartcareers.com',
      jdText: FLIPKART_JD,
      notes: 'Applied via Naukri. Follow up with the recruiter on LinkedIn.',
      appliedAt: d(40),
      nextActionAt: ahead(5),
      nextActionNote: 'Follow up with recruiter',
      tags: ['React', 'E-commerce'],
    },
    {
      company: 'Zomato',
      roleTitle: 'Product Engineer',
      location: 'Gurugram, Haryana',
      workMode: 'On-site',
      source: 'Company site',
      status: 'screening',
      priority: 'High',
      salaryMin: 3200000,
      salaryMax: 4800000,
      jobUrl: 'https://www.zomato.com/careers',
      jdText: '',
      notes: 'Interesting consumer product role. Need to prep design-craft talking points.',
      appliedAt: d(32),
      nextActionAt: ahead(4),
      nextActionNote: 'Review take-home submission',
      tags: ['React', 'Consumer', 'Product'],
    },
    {
      company: 'Freshworks',
      roleTitle: 'Product Engineer',
      location: 'Chennai, Tamil Nadu',
      workMode: 'Hybrid',
      source: 'Company site',
      status: 'applied',
      priority: 'Medium',
      salaryMin: 2800000,
      salaryMax: 3800000,
      jobUrl: 'https://careers.freshworks.com',
      jdText: FRESHWORKS_JD,
      notes: '',
      appliedAt: d(30),
      nextActionAt: ahead(6),
      nextActionNote: 'Follow up on application',
      tags: ['Next.js', 'React', 'SaaS'],
    },
    {
      company: 'Zerodha',
      roleTitle: 'Design Systems Engineer',
      location: 'Bengaluru, Karnataka',
      workMode: 'Hybrid',
      source: 'Networking',
      status: 'saved',
      priority: 'High',
      salaryMin: 3000000,
      salaryMax: 4500000,
      jobUrl: 'https://zerodha.com/careers',
      jdText: ZERODHA_JD,
      notes: 'Perfect fit on paper. Tailor resume around design systems work first.',
      appliedAt: null,
      nextActionAt: ahead(1),
      nextActionNote: 'Tailor resume and apply',
      tags: ['Design Systems', 'Accessibility', 'React'],
    },
    {
      company: 'Meesho',
      roleTitle: 'Fullstack Engineer',
      location: 'Bengaluru, Karnataka',
      workMode: 'Hybrid',
      source: 'Naukri',
      status: 'rejected',
      priority: 'Low',
      salaryMin: 2500000,
      salaryMax: 3800000,
      jobUrl: 'https://www.meesho.io/jobs',
      jdText: '',
      notes: 'Rejected after recruiter screen — role wanted more backend depth.',
      appliedAt: d(24),
      nextActionAt: null,
      nextActionNote: '',
      tags: ['Fullstack'],
    },
    {
      company: 'PhonePe',
      roleTitle: 'Frontend Engineer, Consumer App',
      location: 'Pune, Maharashtra',
      workMode: 'Hybrid',
      source: 'Referral',
      status: 'applied',
      priority: 'High',
      salaryMin: 3000000,
      salaryMax: 4400000,
      jobUrl: 'https://www.phonepe.com/careers',
      jdText: '',
      notes: 'Referred by Rohan. Strong match — emphasise Next.js and performance work.',
      appliedAt: d(22),
      nextActionAt: ahead(8),
      nextActionNote: 'Check in with referrer',
      tags: ['React', 'Fintech', 'Next.js'],
    },
    {
      company: 'Postman',
      roleTitle: 'Senior React Developer',
      location: 'Remote (India)',
      workMode: 'Remote',
      source: 'Job board',
      status: 'rejected',
      priority: 'Low',
      salaryMin: 2600000,
      salaryMax: 3600000,
      jobUrl: 'https://www.postman.com/company/careers',
      jdText: '',
      notes: '',
      appliedAt: d(18),
      nextActionAt: null,
      nextActionNote: '',
      tags: ['React', 'Developer Tools'],
    },
    {
      company: 'Zepto',
      roleTitle: 'Frontend Engineer',
      location: 'Mumbai, Maharashtra',
      workMode: 'On-site',
      source: 'LinkedIn',
      status: 'withdrawn',
      priority: 'Low',
      salaryMin: 2800000,
      salaryMax: 4000000,
      jobUrl: 'https://www.zeptonow.com/careers',
      jdText: '',
      notes: 'Withdrew — process was too slow after the Razorpay offer arrived.',
      appliedAt: d(16),
      nextActionAt: null,
      nextActionNote: '',
      tags: ['React', 'Quick Commerce'],
    },
    {
      company: 'Groww',
      roleTitle: 'Software Engineer',
      location: 'Bengaluru, Karnataka',
      workMode: 'Hybrid',
      source: 'Job board',
      status: 'applied',
      priority: 'Medium',
      salaryMin: 2200000,
      salaryMax: 3200000,
      jobUrl: 'https://groww.in/careers',
      jdText: '',
      notes: '',
      appliedAt: d(12),
      nextActionAt: ahead(9),
      nextActionNote: 'Follow up on application',
      tags: ['TypeScript', 'Fintech'],
    },
    {
      company: 'Dream11',
      roleTitle: 'Senior Frontend Engineer',
      location: 'Mumbai, Maharashtra',
      workMode: 'On-site',
      source: 'Company site',
      status: 'interview',
      priority: 'High',
      salaryMin: 3200000,
      salaryMax: 4600000,
      jobUrl: 'https://dream11.com/careers',
      jdText: '',
      notes: 'Dashboard-heavy product. Prep data-viz and realtime examples.',
      appliedAt: d(9),
      nextActionAt: ahead(6),
      nextActionNote: 'Final round panel',
      tags: ['React', 'Data Visualisation', 'Gaming'],
    },
    {
      company: 'Nykaa',
      roleTitle: 'Fullstack Engineer',
      location: 'Remote (India)',
      workMode: 'Remote',
      source: 'Recruiter',
      status: 'saved',
      priority: 'Medium',
      salaryMin: 2200000,
      salaryMax: 3200000,
      jobUrl: 'https://www.nykaa.com/careers',
      jdText: '',
      notes: '',
      appliedAt: null,
      nextActionAt: ahead(7),
      nextActionNote: 'Apply after Razorpay decision',
      tags: ['Fullstack', 'E-commerce'],
    },
    {
      company: 'Ola',
      roleTitle: 'Senior Web Engineer',
      location: 'Bengaluru, Karnataka',
      workMode: 'Hybrid',
      source: 'Naukri',
      status: 'applied',
      priority: 'Low',
      salaryMin: 2500000,
      salaryMax: 3500000,
      jobUrl: 'https://www.olacabs.com/careers',
      jdText: '',
      notes: '',
      appliedAt: d(4),
      nextActionAt: ahead(10),
      nextActionNote: 'Follow up on application',
      tags: ['React', 'Mobility'],
    },
    {
      company: 'Jupiter',
      roleTitle: 'Senior UI Engineer',
      location: 'Bengaluru, Karnataka',
      workMode: 'On-site',
      source: 'Other',
      status: 'rejected',
      priority: 'Low',
      salaryMin: 2800000,
      salaryMax: 4200000,
      jobUrl: 'https://jupiter.money/careers',
      jdText: '',
      notes: 'Rejected at resume stage — very competitive.',
      appliedAt: d(2),
      nextActionAt: null,
      nextActionNote: '',
      tags: ['Fintech', 'Performance'],
    },
  ]
}
