export const siteConfig = {
  brand: {
    name: "Flex Republic Fitness Gym Iloilo - Plaza Jaro",
    initials: "FR",
    tagline: "No excuses. Just results.",
    description:
      "Affordable, results-driven fitness in Iloilo. Train smarter with coaching support, flexible access, and one of the lowest trainer fees in the city.",
    email: "flexrepublicgym@gmail.com",
    socials: [
      { label: "Facebook", href: "#" },
    ],
  },

  nav: [
    { label: "Branch", href: "#portfolio" },
    { label: "Services", href: "#services" },
    { label: "Process", href: "#process" },
    { label: "Contact", href: "#contact" },
  ],

  hero: {
    badge: "4.4K followers • Open everyday",
    headline: "Train at Iloilo’s most affordable gym — starting at ₱499/month",
    subheadline:
      "No membership fee. Free beginner program. Coaching support included. Join Flex Republic and level up your fitness game today.",
    ctas: [
      { label: "Join Now", href: "#contact" },
      { label: "View Rates", href: "#services" },
    ],
    image: "/images/hero.png",
  },

  stats: [
    { label: "Starting Price", value: "₱499/mo" },
    { label: "Membership Fee", value: "None" },
    { label: "Branches", value: "2 Locations" },
    { label: "Open", value: "Daily" },
  ],

  trustedBy: ["4.4K FOLLOWERS", "ILOILO FITNESS COMMUNITY"],

  projects: [
    {
      name: "Flex Republic Jaro Plaza",
      category: "Main Branch",
      result: "High member retention",
      description:
        "Located at Top Floor, New Empress Pension Palace Bldg., Brgy. Benedicto, Jaro, Iloilo City.",
      image: "/images/project1.png",
      link: "#",
    },
    {
      name: "Flex Republic B. Complex",
      category: "Second Branch",
      result: "Dual gym access",
      description:
        "4th Floor, B Lifestyle Complex Diversion Road, Jaro, Iloilo City.",
      image: "/images/project2.png",
      link: "#",
    },
  ],

  testimonials: [
    {
      name: "Gym Member",
      role: "Student Plan",
      quote:
        "Super affordable and beginner-friendly. The free workout program really helped me start.",
      image: "/images/testimonial1.png",
    },
    {
      name: "Gym Member",
      role: "Professional Plan",
      quote:
        "No membership fee and great coaching support. Best value gym in Iloilo.",
      image: "/images/testimonial2.png",
    },
    {
      name: "Gym Member",
      role: "Dual Pass User",
      quote:
        "Having access to two gyms with one membership is a huge advantage.",
      image: "/images/testimonial3.png",
    },
  ],

  services: [
    {
      name: "Student Plan",
      price: "₱499/month",
      description: "Best entry-level fitness plan for students.",
      features: [
        "1 Month Gym Access",
        "FREE Beginner Workout Program",
        "1-Day Coaching Assistance",
        "No Membership Fee",
      ],
      cta: "Join Now",
      href: "#contact",
    },
    {
      name: "Professional Plan",
      price: "₱599/month",
      description: "Full access plan for working professionals.",
      features: [
        "1 Month Gym Access",
        "FREE Beginner Workout Program",
        "1-Day Coaching Assistance",
        "No Membership Fee",
      ],
      cta: "Join Now",
      href: "#contact",
      highlighted: true,
    },
    {
      name: "Dual Pass",
      price: "₱599 - ₱749/month",
      description: "One membership, access to two gyms.",
      features: [
        "Access to Jaro Plaza & B. Complex",
        "Flexible training locations",
        "Student & Professional rates available",
      ],
      cta: "Join Now",
      href: "#contact",
    },
  ],

  process: [
    {
      step: "01",
      title: "Sign Up",
      description: "Choose your plan — no membership fee required.",
    },
    {
      step: "02",
      title: "Start Training",
      description: "Get your free beginner workout program and start immediately.",
    },
    {
      step: "03",
      title: "Get Guidance",
      description: "Enjoy 1-day coaching assistance to kickstart your journey.",
    },
    {
      step: "04",
      title: "Level Up",
      description: "Upgrade with personal coaching as low as ₱2,499/month.",
    },
  ],

  contact: {
    headline: "Join Flex Republic Today",
    subheadline:
      "Visit us at Jaro Plaza or message us to get started. No excuses. Just results.",
    fields: [
      { name: "name", label: "Your Name", type: "text", placeholder: "Juan Dela Cruz" },
      { name: "gymName", label: "Preferred Branch", type: "text", placeholder: "Jaro Plaza or B. Complex" },
      { name: "email", label: "Email", type: "email", placeholder: "you@email.com" },
    ],
    submitLabel: "Join Now",
  },

  footer: {
    note:
      "Top Floor, New Empress Pension Palace Bldg., Brgy. Benedicto, Jaro, Iloilo City • 0908 396 9381",
  },
}