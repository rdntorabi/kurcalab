/** Fixed facts about the site. Start here when you add a language. */
export const site = {
  name: 'Kitperch',
  lang: 'en',
  locale: 'en_US',
  themeColor: '#faf8ff',
  themeColorDark: '#0c0717',
  /**
   * Optional Adobe Fonts web project id. While empty, no Adobe file is loaded.
   * To go back to Adelphi PE Variable: fonts.adobe.com → Web Projects → "Kurcalab",
   * set the character set to "All characters", put the id ('opu7yrm') here and set
   * --font-sans in tokens.css to 'adelphi-pe-variable'.
   */
  adobeFontsKitId: '' as string,
  /** The agent used in the “Pick, copy, paste” cards on the home page (slug). */
  demoAgent: 'scriptwriter' as string,
  /**
   * Visitor counter (goatcounter.com, no cookies). Put your site code here: for
   * https://kitperch.goatcounter.com the code is 'kitperch'. While empty, nothing is counted
   * and no outside file is loaded.
   */
  goatcounterCode: 'kitperch' as string,
} as const;
