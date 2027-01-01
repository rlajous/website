/** User agents that declare themselves as automation. `cubot` is a phone brand, not a bot. */
const BOT_USER_AGENT =
  /(?<!cu)bot\b|bot\/|crawler|spider|headless|lighthouse|pagespeed|prerender|phantomjs|puppeteer|playwright|selenium/i;

/**
 * Browsers seen flooding the analytics in December 2026 from datacenter cities. Each entry
 * needs both the user agent and the exact window size to match. A real iPhone does not report
 * a 375x667 window in Safari, because the toolbars take part of the screen.
 */
const OBSERVED_BOTS = [
  { userAgent: /iPhone OS 15_0 like Mac OS X.*Version\/15\.0 Mobile/, width: 375, height: 667 },
  { userAgent: /Macintosh.*Chrome\/130\.0\.0\.0 Safari/, width: 1920, height: 870 },
];

/**
 * Whether this browser looks automated. Only used to keep it out of analytics: the site
 * behaves exactly the same for it.
 */
export function isAutomatedBrowser(): boolean {
  const { userAgent, webdriver } = window.navigator;
  if (webdriver || BOT_USER_AGENT.test(userAgent)) return true;
  return OBSERVED_BOTS.some(
    (bot) =>
      bot.userAgent.test(userAgent) &&
      window.innerWidth === bot.width &&
      window.innerHeight === bot.height
  );
}
