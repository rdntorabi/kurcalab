/** Fixed facts about the site. Start here when you add a language. */
export const site = {
  name: 'Kurcalab',
  lang: 'en',
  locale: 'en_US',
  themeColor: '#faf8ff',
  themeColorDark: '#110b1f',
  /**
   * Optional Adobe Fonts web project id. While empty, no Adobe file is loaded.
   * To go back to Adelphi PE Variable: fonts.adobe.com → Web Projects → "Kurcalab",
   * set the character set to "All characters", put the id ('opu7yrm') here and set
   * --font-sans in tokens.css to 'adelphi-pe-variable'.
   */
  adobeFontsKitId: '' as string,
  /** The agent shown in the panel next to the home page banner (slug). */
  spotlightAgent: 'content-planner' as string,
  /** Order of "From idea to published": the agent and the verb for that step. */
  workflow: [
    { slug: 'content-planner', verb: 'Plan' },
    { slug: 'scriptwriter', verb: 'Write' },
    { slug: 'video-editor', verb: 'Cut' },
    { slug: 'editor', verb: 'Polish' },
  ],
} as const;
