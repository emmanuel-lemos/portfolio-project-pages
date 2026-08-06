import type { ResponsiveData } from '@/types/project'

const responsividade: ResponsiveData = {

  enabled: true,

  label:
    'Responsive Experience',

  title:
    'Built for',

  highlight:
    'every screen.',

  description:
    'The ecommerce experience was carefully adapted across desktop and mobile, preserving visual identity, custom components, and usability throughout every device.',

  enlarge:
    'Enlarge',


  desktop: {

    hero: {

      title:
        'Complete desktop experience',

      description:
        'A responsive ecommerce presentation displayed across desktop, tablet, and mobile mockups, showcasing the final adaptive experience.',

    },


    items: [

      {
        title:
          'Custom Factory Gallery',

        description:
          'A custom JavaScript gallery created through a dedicated route, extending the original Tray theme with a personalized institutional experience.',
      },

      {
        title:
          'Premium Product Page',

        description:
          'Customized product layout with optimized images, structured variations, pricing, and interface improvements focused on conversion and usability.',
      },

      {
        title:
          'Mobile-First Link Hub',

        description:
          'A custom JavaScript link tree integrated into the ecommerce domain, designed with a responsive structure for multiple channels and marketplaces.',
      },

    ],

  },


  mobile: {

    hero: {

      title:
        'Mobile optimized',

      description:
        'The storefront was redesigned for smaller screens, maintaining clarity, navigation speed, and premium visual consistency.',

    },


    left: {

      title:
        'Clean navigation',

      description:
        'A structured mobile menu with categories and subcategories designed for intuitive product discovery.',

    },


    right: {

      title:
        'Responsive workflow',

      description:
        'Custom pages and components adapted to provide the same experience across different devices.',

    },


    items: [

      {
        title:
          'Mobile Storefront',

        description:
          'The main ecommerce page adapts banners, products, and visual elements into a clean mobile shopping experience.',
      },

      {
        title:
          'Smart Menu',

        description:
          'A redesigned hamburger menu organizes categories and subcategories, improving navigation and accessibility.',
      },

      {
        title:
          'Mobile Link Hub',

        description:
          'The custom JavaScript link tree provides a fast mobile-first experience for accessing marketplaces, website links, and communication channels.',
      },

    ],

  },

}


export default responsividade