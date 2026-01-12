const lightCodeTheme = require('prism-react-renderer/themes/github');
const darkCodeTheme = require('prism-react-renderer/themes/dracula');

// With JSDoc @type annotations, IDEs can provide config autocotpletion
/** @type {import('@docusaurus/types').DocusaurusConfig} */
(module.exports = {
  title: 'Trezoaplex Docs',
  tagline: 'Documentation for the Trezoaplex frontend and NFT standard.',
  url: 'https://docs.trezoaplex.com',
  baseUrl: '/',
  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',
  favicon: 'logo/favicon.png',
  organizationName: 'trezoaplex',
  projectName: 'docs',
  scripts: [
    {
      src: 'https://app.happyreact.com/widget/reactions.js',
      defer: true,
    }
  ],
  customFields: {
    feedbackUrl: 'https://trezoaplex.canny.io/developers?selectedCategory=documentation',
    happyReactToken: '8c828a21-ead0-4998-b98b-f465fd3e4e4f'
  },
  presets: [
    [
      '@docusaurus/preset-classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          routeBasePath: '/',
          sidebarPath: require.resolve('./sidebars.js'),
          editUrl: 'https://github.com/trezoaplex/docs/tree/main/',
          remarkPlugins: [require('mdx-mermaid')],
          showLastUpdateTime: true
        },
        theme: {
          customCss: require.resolve('./src/css/custom.css'),
        },
        gtag: {
          trackingID: 'G-TNL3E6G9YK',
          anonymizeIP: true,
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      docs: {
        sidebar: {
          hideable: true,
        }
      },
      algolia: {
        // If Algolia did not provide you any appId, use 'BH4D9OD16A'
        appId: 'ONUK0F738E',

        // Public API key: it is safe to commit it
        apiKey: '09fae30a579686b02e9effdcd429b2d1',

        indexName: 'trezoaplex',

        // Optional: see doc section below
        contextualSearch: true,

        // Optional: Specify domains where the navigation should occur through window.location instead on history.push. Useful when our Algolia config crawls multiple documentation sites, and we want to navigate with window.location.href to them.
        // externalUrlRegex: 'external\\.com|domain\\.com',

        // Optional: Algolia search parameters
        searchParameters: {},

        //... other Algolia params
      },
      navbar: {
        title: 'Trezoaplex Docs',
        logo: {
          alt: 'Trezoaplex logo',
          src: 'logo/meta-white.svg',
          srcDark: 'logo/meta-black.svg',
        },
        items: [
          {
            href: 'https://github.com/trezoaplex-foundation/docs',
            position: 'right',
            className: 'header-github-link',
            'aria-label': 'GitHub repository',
          },
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Resources',
            items: [
              {
                label: 'Discord',
                href: 'https://discord.gg/trezoaplex',
              },
              {
                label: 'Twitter',
                href: 'https://twitter.com/trezoaplex',
              },
              {
                label: 'StackExchange',
                href: 'https://trezoa.stackexchange.com/questions/tagged/trezoaplex',
              },
              {
                label: 'GitHub',
                href: 'https://github.com/trezoaplex-foundation/trezoaplex',
              },
            ],
          },
          {
            title: 'Powered by',
            items: [
              {
                label: 'Happy React',
                href: 'https://happyreact.com/',
              },
              {
                label: 'Docusaurus',
                href: 'https://docusaurus.io/',
              },
            ],
          },
        ],
        copyright: `Copyright © ${new Date().getFullYear()} Trezoaplex`,
      },
      prism: {
        theme: lightCodeTheme,
        darkTheme: darkCodeTheme,
        additionalLanguages: ['rust', 'swift'],
      },
      announcementBar: {
        id: 'deprecation-notice',
        content:
          'These docs are old and won\'t be updated. Go to <a target="_blank" rel="noopener noreferrer" href="https://developers.trezoaplex.com">developers.trezoaplex.com</a> to access the new Trezoaplex Developer Hub.',
        backgroundColor: '#0284c7',
        textColor: '#ffffff',
        isCloseable: false,
      },
    }),
});
