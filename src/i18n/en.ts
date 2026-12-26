/**
 * Interface texts (English).
 * To add a language, copy this file (e.g. de.ts), translate the texts
 * and add it to the dictionary in src/i18n/index.ts.
 */
export const en = {
  meta: {
    homeTitle: 'Kurcalab · AI agent templates',
    homeDescription:
      'Copy a ready-made AI agent and run it in your own Claude or ChatGPT chat. No account, setup or API key needed.',
    agentTitle: (name: string) => `${name} · Kurcalab`,
    notFoundTitle: 'Page not found · Kurcalab',
  },
  a11y: {
    skipToContent: 'Skip to content',
    mainNav: 'Main menu',
    breadcrumb: 'Breadcrumb',
    home: 'Kurcalab home page',
  },
  nav: {
    library: 'Library',
    examples: 'Examples',
    howItWorks: 'How it works',
    faq: 'FAQ',
    categories: 'Categories',
  },
  theme: {
    dark: 'Dark theme',
  },
  topbar: {
    fact: 'No account or API key needed',
  },
  home: {
    title: 'Copy ready-made AI agents and run them in your own chat.',
    lead: 'Find the agent for your job, copy its instructions, and paste them into Claude or ChatGPT.',
    explore: 'Explore agents',
    characterAlt: 'Kurcalab’s woodpecker mascot',
    seeExample: 'See the example',
    libraryTitle: 'Agents',
    agentCount: (n: number) => (n === 1 ? '1 agent' : `${n} agents`),
    filterAll: 'All',
    filterLabel: 'Filter by category',
    searchLabel: 'What do you want to do?',
    searchPlaceholder: 'Search agents or tasks',
    searchResults: (n: number) => (n === 0 ? 'No matching agents.' : n === 1 ? '1 agent found.' : `${n} agents found.`),
    showAll: 'Show all',
    emptyTitle: 'There is no agent for this job yet.',
    emptyBody: 'Try another word or browse all agents.',
    clearSearch: 'Clear search',
    spotlightBadge: 'New agent',
    workflowTitle: 'From idea to published: four agents',
    showcaseTitle: 'Agents at work',
    showcaseLink: 'Full example',
    howTitle: 'Three steps',
    howSteps: [
      { title: 'Pick your agent', body: 'Find the one that fits your job and look at its example output.' },
      { title: 'Copy the template', body: 'One button puts the full instructions on your clipboard.' },
      { title: 'Paste it into a chat', body: 'Open a new chat in Claude or ChatGPT. The agent asks you for the rest.' },
    ],
    faqTitle: 'Frequently asked questions',
    faq: [
      {
        q: 'What is Kurcalab?',
        a: 'A library of AI agent templates. Each template is a ready-made set of instructions that does one job step by step.',
      },
      {
        q: 'How do I use it?',
        a: 'Press “Copy template” on the agent’s page, open a new chat in Claude or ChatGPT, and paste. The agent asks you for what it needs.',
      },
      {
        q: 'Do I need an account or an API key?',
        a: 'No. You don’t sign up for Kurcalab; you use the template in your own AI chat.',
      },
      {
        q: 'Which AI assistants can I use?',
        a: 'The templates are written with Claude and ChatGPT in mind. You can also try them in similar chat assistants.',
      },
      {
        q: 'Does Kurcalab see what I write?',
        a: 'No. The chat happens in the AI service you use; Kurcalab can’t see it.',
      },
      {
        q: 'Can I change the template?',
        a: 'Yes. Edit the text however you like before you paste it. For example, you can add a rule for your brand.',
      },
    ],
  },
  card: {
    inspect: 'View template',
  },
  agent: {
    sourceOriginal: 'Kurcalab original',
    sourceGithub: 'Adapted from GitHub',
    draft: 'Draft',
    copy: 'Copy template',
    copyShort: 'Copy',
    copied: 'Copied',
    copySuccess: 'Template copied to your clipboard.',
    copyFallback:
      'It couldn’t be copied automatically. The template text is selected; copy it with Ctrl+C, or with “Copy” on your phone.',
    nextStepLabel: 'Next step',
    nextStep: 'Open a new chat in Claude or ChatGPT and paste the template.',
    bringTitle: 'What to bring',
    required: 'Required',
    optional: 'Optional',
    whatTitle: (name: string) => `What does ${name} do?`,
    exampleTitle: 'Example',
    exampleLead: 'After you paste the template, the chat goes roughly like this.',
    exampleYou: 'You',
    exampleStepInput: 'You give your details',
    exampleStepAgent: 'It offers options',
    exampleStepChoice: 'You choose',
    exampleStepOutput: 'It delivers the result',
    copyPanel: 'Use the template',
    promptTitle: 'The full template',
    promptLead: 'The copy button copies all of this text, exactly as it is.',
    detailsTitle: 'Template details',
    detailsSource: 'Source',
    detailsLicense: 'License',
    detailsTools: 'Tools needed',
    detailsToolOptional: 'optional',
    detailsTests: 'Platform tests',
    detailsLanguage: 'Language',
    testResult: {
      works: 'Works',
      partial: 'Partly works',
      fails: 'Doesn’t work',
    },
    backToLibrary: 'Back to the library',
    moreTitle: 'More agents',
  },
  languages: {
    tr: 'Turkish',
    en: 'English',
  } as Record<string, string>,
  footer: {
    mascot: 'Our mascot is a woodpecker: it pokes into everything.',
    disclaimer:
      'Kurcalab is not affiliated with Anthropic or OpenAI. Claude and ChatGPT are trademarks of their owners.',
  },
  notFound: {
    title: 'We couldn’t find this page.',
    body: 'The agent you’re looking for may have moved or may not be published yet.',
  },
};

export type Strings = typeof en;
