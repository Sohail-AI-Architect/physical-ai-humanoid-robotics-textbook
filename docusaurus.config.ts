import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const isVercel = process.env.VERCEL === '1';
const siteUrl = process.env.SITE_URL || (isVercel ? 'https://physical-ai-humanoid-robotics-textb-two-zeta.vercel.app' : 'https://sohail-ai-architect.github.io');
const baseUrl = process.env.BASE_URL || (isVercel ? '/' : '/physical-ai-humanoid-robotics-textbook/');
const hfSpacesUrl = 'https://iqra-sohail-2025-physical-ai-humanoid-robotics-textbook.hf.space';
const apiBaseUrl = process.env.API_BASE_URL || hfSpacesUrl;
const authBaseUrl = process.env.AUTH_BASE_URL || hfSpacesUrl;

const config: Config = {
  title: 'Physical AI & Humanoid Robotics',
  tagline: 'From Digital Brain to Embodied Humanoid Intelligence',
  favicon: 'img/favicon.ico',

  // Default SEO / social-card tags. Per-page front matter can override them.
  headTags: [
    {
      tagName: 'meta',
      attributes: {
        name: 'description',
        content:
          'A university-level textbook for Physical AI and Humanoid Robotics: ROS 2, Gazebo & Unity, NVIDIA Isaac, and Vision-Language-Action models.',
      },
    },
    {
      tagName: 'meta',
      attributes: {
        name: 'keywords',
        content:
          'physical ai, humanoid robotics, ROS 2, gazebo, unity, nvidia isaac, vision language action, robotics textbook',
      },
    },
    {
      tagName: 'meta',
      attributes: {property: 'og:type', content: 'website'},
    },
    {
      tagName: 'meta',
      attributes: {property: 'og:image', content: `${siteUrl}${baseUrl}og.png`},
    },
    {
      tagName: 'meta',
      attributes: {property: 'og:image:width', content: '1200'},
    },
    {
      tagName: 'meta',
      attributes: {property: 'og:image:height', content: '630'},
    },
    {
      tagName: 'meta',
      attributes: {name: 'twitter:card', content: 'summary_large_image'},
    },
    {
      tagName: 'meta',
      attributes: {name: 'twitter:image', content: `${siteUrl}${baseUrl}og.png`},
    },
  ],

  url: siteUrl,
  baseUrl,

  organizationName: 'Sohail-AI-Architect',
  projectName: 'physical-ai-humanoid-robotics-textbook',

  onBrokenLinks: 'warn',
  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'warn',
    },
  },

  customFields: {
    apiBaseUrl,
    authBaseUrl,
  },

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          routeBasePath: '/docs',
          editUrl: 'https://github.com/Sohail-AI-Architect/physical-ai-humanoid-robotics-textbook/edit/main/',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  plugins: [
    [
      '@docusaurus/plugin-client-redirects',
      {
        redirects: [
          {
            from: '/docs/week-1-2-foundations',
            to: '/docs/intro-physical-ai/week-1-2-foundations',
          },
          {
            from: '/docs/module-1-ros2/week-3-5-ros2-fundamentals',
            to: '/docs/week-3-5-ros2-fundamentals',
          },
        ],
      },
    ],
  ],

  themeConfig: {
    image: 'og.png',
    colorMode: {
      // Follow the OS preference until the visitor picks a mode; Docusaurus then
      // persists that choice in localStorage and keeps the toggle in sync.
      defaultMode: 'dark',
      disableSwitch: false,
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'Physical AI',
      logo: {
        alt: 'Physical AI & Humanoid Robotics',
        src: 'img/logo.svg',
        style: {height: '28px', width: 'auto'},
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'bookSidebar',
          position: 'left',
          label: 'Course',
        },
        {
          to: '/docs/hardware-requirements',
          label: 'Hardware',
          position: 'left',
        },
        {
          to: '/docs/assessments-capstone',
          label: 'Capstone',
          position: 'left',
        },
        {
          type: 'custom-auth',
          position: 'right',
        },
        {
          href: 'https://github.com/Sohail-AI-Architect/physical-ai-humanoid-robotics-textbook',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Course',
          items: [
            {label: 'Introduction', to: '/docs/intro-physical-ai'},
            {label: 'Module 1: ROS 2', to: '/docs/module-1-ros2'},
            {label: 'Module 2: Gazebo & Unity', to: '/docs/module-2-gazebo-unity'},
            {label: 'Module 3: NVIDIA Isaac', to: '/docs/module-3-nvidia-isaac'},
            {label: 'Module 4: VLA & Capstone', to: '/docs/module-4-vla-capstone'},
          ],
        },
        {
          title: 'Resources',
          items: [
            {label: 'Hardware Requirements', to: '/docs/hardware-requirements'},
            {label: 'Assessments & Capstone', to: '/docs/assessments-capstone'},
          ],
        },
        {
          title: 'Links',
          items: [
            {
              label: 'GitHub',
              href: 'https://github.com/Sohail-AI-Architect/physical-ai-humanoid-robotics-textbook',
            },
            {
              label: 'Panaversity',
              href: 'https://panaversity.org',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Panaversity. Built with Docusaurus by Sohail-Nawaz.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['python', 'bash', 'yaml'],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
