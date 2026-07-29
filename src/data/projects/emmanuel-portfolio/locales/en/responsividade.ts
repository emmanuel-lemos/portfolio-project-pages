import type { ResponsiveData } from '@/types/project'


const responsividade: ResponsiveData = {

  enabled: true,


  label:
    'Responsive Design',


  title:
    'An experience adapted',


  highlight:
    'for every device.',


  description:
    'The project was developed considering different screen sizes, ensuring a consistent experience across desktop, tablet and mobile devices.',

  enlarge:
  'Enlarge',

  desktop: {

    hero: {

      title:
        'Desktop version',

      description:
        'Main layout designed for larger screens, taking advantage of available space.',

    },


    items: [

    {
      title: "Adaptive Interface",
      description:
        "Animations and interactive elements maintain performance, alignment and usability across different screen sizes.",
    },

    {
      title: "Consistent Navigation",
      description:
        "Projects are presented in a responsive gallery that preserves context, visual hierarchy and accessibility on any device.",
    },

    {
      title: "Complete Experience",
      description:
        "Contact section optimized for desktop and mobile, prioritizing clarity, accessibility and seamless interaction.",
    },

  ],

  },


  mobile: {

    hero: {

      title:
        'Mobile version',

      description:
        'Interface reorganized for small screens while maintaining simple navigation.',

    },


    left: {

      title:
        'Adapted navigation',

      description:
        'Elements repositioned to improve usability on mobile devices.',

    },


    right: {

      title:
        'Optimized content',

      description:
        'Images and information adjusted for comfortable reading and performance.',

    },


    items: [

    {
      title: "Optimized Hero",
      description:
        "The hero section adapts seamlessly to mobile, preserving animations while introducing a compact navigation with a hamburger menu.",
    },

    {
      title: "Intuitive Navigation",
      description:
        "Clean mobile menu with quick access to every section, language selection and light/dark mode for a smooth browsing experience.",
    },

    {
      title: "Mobile-First Contact",
      description:
        "Contact section redesigned for smaller screens, ensuring comfortable interaction, readability and effortless form submission.",
    },

  ],

  },

}


export default responsividade