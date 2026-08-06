import type { ResponsiveData } from '@/types/project'

const responsividade: ResponsiveData = {

  enabled: false,

  label:
    'Responsive Design',

  title:
    'A consistent experience',

  highlight:
    'across every device.',

  description:
    'Demonstrate how the interface adapts to different screen sizes while preserving usability, performance, and visual consistency.',

  enlarge:
    'Enlarge',

  desktop: {

    hero: {

      title:
        'Desktop version',

      description:
        'Layout optimized for larger screens, making better use of the available space.',

    },

    items: [

      {

        title:
          'Spacious layout',

        description:
          'The interface takes advantage of horizontal space to organize information clearly.',

      },

      {

        title:
          'Visual hierarchy',

        description:
          'Components are arranged with consistent spacing and clear organization.',

      },

      {

        title:
          'Productivity',

        description:
          'Workflows optimized for mouse, keyboard, and multitasking on desktop devices.',

      },

    ],

  },

  mobile: {

    hero: {

      title:
        'Mobile version',

      description:
        'An experience tailored for smaller screens without compromising navigation.',

    },

    left: {

      title:
        'Simplified navigation',

      description:
        'Menus and actions reorganized for easier interaction on mobile devices.',

    },

    right: {

      title:
        'Optimized content',

      description:
        'Images and interface elements adjusted for readability, accessibility, and performance.',

    },

    items: [

      {

        title:
          'Responsive layout',

        description:
          'Components automatically adapt to different screen resolutions.',

      },

      {

        title:
          'Consistent experience',

        description:
          'The interface preserves its visual identity and usability across devices.',

      },

      {

        title:
          'Performance',

        description:
          'Images and assets optimized for fast loading on mobile connections.',

      },

    ],

  },

}

export default responsividade