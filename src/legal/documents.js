// English legal copy for Postiz Wilrd14. This module is the only wording source:
// React pages and scripts/prerender.mjs both render it, and the build fails if a
// required TikTok / operator phrase disappears. Keep the prose in English.

const postizUrl = 'https://postiz.wilrd14.dev'
const siteUrl = 'https://wilrd14.dev'
const email = 'williamsvillavizar204@gmail.com'
const effectiveDate = 'December 11, 2026'
const tiktokPrivacyUrl = 'https://www.tiktok.com/legal/page/eea/privacy-policy/en'
const revokePath = 'Settings → Security & permissions → Apps and services permissions'

const esc = (value) => String(value)
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')

const a = (href, label) => `<a href="${esc(href)}">${esc(label)}</a>`
const code = (value) => `<code>${esc(value)}</code>`
const strong = (value) => `<strong>${esc(value)}</strong>`
const em = (value) => `<em>${esc(value)}</em>`
const h2 = (value) => `<h2>${esc(value)}</h2>`
const p = (html) => `<p>${html}</p>`
const card = (html) => `<div class="card"><p>${html}</p></div>`
const ul = (items) => `<ul>${items.map((item) => `<li>${item}</li>`).join('')}</ul>`

const SHARED_PHRASES = [
  'Williams R. Villavizar',
  postizUrl,
  siteUrl,
  effectiveDate,
  `Effective date: ${effectiveDate}`,
  email,
  'user.info.basic',
  'video.publish',
  'video.upload',
  'Apps and services permissions',
  'Security &amp; permissions',
  'Public registration is disabled',
  'Postiz Wilrd14',
  'Content Posting API',
]

const REQUIRED_PHRASES = {
  terms: [
    ...SHARED_PHRASES,
    'TikTok Login Kit',
    'href="/privacy"',
    'Dominican Republic',
    'at least 18',
    'as is',
    'revoke the Service',
    'Terms of Service',
  ],
  privacy: [
    ...SHARED_PHRASES,
    'href="/terms"',
    'Login Kit',
    'OAuth access and refresh tokens',
    'stored tokens are deleted',
    'do not sell',
    'under 13',
    'Direct Post',
    'disconnecting TikTok inside Postiz',
    tiktokPrivacyUrl,
    'Privacy Policy',
  ],
}

function articleShell(title, blocks, related) {
  return [
    `<p class="legal-back">${a('/', 'Home')}</p>`,
    '<p class="label-mono">Postiz Wilrd14</p>',
    `<h1>${esc(title)}<span class="cursor" aria-hidden="true"></span></h1>`,
    `<p class="legal-meta">${esc('Postiz Wilrd14')} · ${a(postizUrl, postizUrl)} · ${esc(`Effective date: ${effectiveDate}`)}</p>`,
    ...blocks,
    `<nav class="legal-related" aria-label="Related pages">${related.map(([href, label]) => a(href, label)).join('')}</nav>`,
  ].join('\n')
}

function termsArticle() {
  return articleShell('Terms of Service', [
    card(
      `${esc('Postiz Wilrd14 is a private, self-hosted instance of the open-source Postiz social media scheduling and publishing platform, operated by Williams R. Villavizar (')}${a(siteUrl, 'wilrd14.dev')}${esc('). It is used by its operator to plan, schedule and publish content to the operator\'s own social media accounts, including TikTok.')}`,
    ),
    h2('1. Acceptance of these terms'),
    p(`${esc('By accessing or using Postiz Wilrd14 ("the Service"), or by connecting a social media account to it, you agree to these Terms of Service and to our ')}${a('/privacy', 'Privacy Policy')}${esc('. If you do not agree, do not use the Service.')}`),
    h2('2. Who may use the Service'),
    p(esc('The Service is a personal tool. Public registration is disabled. Only the operator and accounts the operator explicitly authorizes may sign in. You must be at least 18 years old, or the age of majority in your jurisdiction, and you must own or be authorized to manage any social media account you connect.')),
    h2('3. Connected social media accounts and TikTok'),
    p(`${esc('The Service lets the user connect third-party platforms through their official APIs and OAuth authorization flows. When you connect TikTok, you authorize the Service, through TikTok Login Kit, to read your basic profile information (scope ')}${code('user.info.basic')}${esc(') and, through the TikTok Content Posting API, to upload and publish video content to your TikTok account (scopes ')}${code('video.upload')}${esc(' and ')}${code('video.publish')}${esc(').')}`),
    ul([
      esc('Content is published or scheduled only when the authorized user creates and approves it in the Service.'),
      esc('Posts made to TikTok are subject to TikTok\'s own Terms of Service, Community Guidelines and developer policies. You are responsible for ensuring the content you publish complies with them.'),
      `${esc('You can disconnect TikTok at any time from Postiz Wilrd14, or revoke the Service\'s access from your TikTok account settings (')}${esc(revokePath)}${esc(').')}`,
    ]),
    h2('4. User content'),
    p(esc('You retain all rights to the videos, images, captions and other material you upload ("User Content"). You grant the operator only the limited permission needed to store, process and transmit that content to the social platforms you selected, as instructed by you. You are solely responsible for your User Content and confirm that you have the rights needed to publish it.')),
    h2('5. Acceptable use'),
    p(esc('You agree not to use the Service to publish unlawful, infringing, deceptive or harmful content, to access accounts you are not authorized to manage, to interfere with the Service or the APIs of connected platforms, or to attempt to bypass platform limits or security measures.')),
    h2('6. Third-party services'),
    p(esc('The Service depends on third-party platforms such as TikTok, Instagram, Facebook, YouTube, X and LinkedIn. The operator does not control those platforms and is not responsible for their availability, changes to their APIs, or actions they take on your accounts or content.')),
    h2('7. Availability and changes'),
    p(esc('The Service is provided "as is" and "as available", without warranties of any kind, to the extent permitted by law. The operator may modify, suspend or discontinue the Service, or these terms, at any time. Material changes will be reflected by updating the effective date on this page.')),
    h2('8. Limitation of liability'),
    p(esc('To the maximum extent permitted by law, the operator is not liable for any indirect, incidental or consequential damages, or for loss of data, content or accounts, arising from the use of the Service or of connected third-party platforms.')),
    h2('9. Termination'),
    p(esc('The operator may suspend access to the Service for any account that violates these terms. You may stop using the Service and disconnect your social accounts at any time.')),
    h2('10. Governing law'),
    p(esc('These terms are governed by the laws of the Dominican Republic, without regard to conflict-of-law rules.')),
    h2('11. Contact'),
    p(`${esc('Questions about these terms: ')}${a(`mailto:${email}`, email)}${esc(' or ')}${a(siteUrl, siteUrl)}${esc('.')}`),
  ], [
    ['/privacy', 'Privacy Policy'],
    ['/', 'wilrd14.dev'],
    [postizUrl, 'Postiz Wilrd14'],
  ])
}

function privacyArticle() {
  return articleShell('Privacy Policy', [
    card(
      `${esc('This Privacy Policy explains how Postiz Wilrd14 (')}${a(postizUrl, postizUrl)}${esc('), a private, self-hosted social media scheduling tool operated by Williams R. Villavizar (')}${a(siteUrl, 'wilrd14.dev')}${esc('), collects, uses, stores and protects information, including data obtained from TikTok.')}`,
    ),
    h2('1. Scope'),
    p(esc('Postiz Wilrd14 is a personal tool used by its operator to manage the operator\'s own social media accounts. Public registration is disabled. This policy applies to the operator and to any account the operator authorizes to connect to the Service.')),
    h2('2. Information we collect'),
    ul([
      `${strong('Account data:')} ${esc('the email address and credentials used to sign in to the Postiz Wilrd14 dashboard.')}`,
      `<strong>${esc('TikTok data via Login Kit (')}${code('user.info.basic')}${esc('):')}</strong> ${esc('your TikTok open ID, display name, avatar and profile identifiers, used to authenticate your TikTok account and show the connected creator profile inside Postiz.')}`,
      `${strong('TikTok creator settings:')} ${esc('information returned by the Content Posting API, such as available privacy level options and whether comments, duet or stitch are allowed on your account.')}`,
      `${strong('Content you upload:')} ${esc('videos, images, captions, hashtags, privacy and interaction settings, and scheduled dates and times.')}`,
      `${strong('Technical data:')} ${esc('standard server logs (IP address, browser type, timestamps) needed to operate and secure the Service.')}`,
    ]),
    h2('3. How we use this information'),
    ul([
      esc('To authenticate you and display the connected TikTok account in Postiz Wilrd14.'),
      `${esc('To upload, schedule and publish the content you create to the social accounts you connected, through the TikTok Content Posting API (')}${code('video.publish')}${esc(' for Direct Post and ')}${code('video.upload')}${esc(' for sending media to your TikTok inbox) and the equivalent official APIs of other platforms.')}`,
      esc('To show publishing status and errors, and to keep the Service secure.'),
    ]),
    p(esc('We do not sell, rent or share your personal data or TikTok data with third parties for advertising or marketing, and we do not use TikTok data for any purpose other than the features described here.')),
    h2('4. OAuth tokens and storage'),
    p(esc('When you connect TikTok or another platform, the Service receives OAuth access and refresh tokens. These tokens are stored in the Service\'s private database on the operator\'s server and are used only to call the platform\'s API on your behalf. They are never displayed publicly or shared with third parties. Uploaded media is stored on the operator\'s server until it is published or deleted.')),
    h2('5. Sharing with third parties'),
    p(`${esc('Content and the data required to publish it are sent only to the social platform you chose (for example, TikTok) when you publish or when a scheduled post is due. Those platforms process the data under their own privacy policies, such as the ')}${a(tiktokPrivacyUrl, 'TikTok Privacy Policy')}${esc('. Hosting and infrastructure providers may process data only as needed to run the Service.')}`),
    h2('6. Data retention and deletion'),
    p(esc('Connected-account data and OAuth tokens are kept while the account remains connected. When you disconnect a social account in Postiz Wilrd14, its stored tokens are deleted and the Service can no longer access that account. You may also request deletion of your data by contacting us.')),
    h2('7. Your rights and revoking access'),
    ul([
      `${esc('You can revoke Postiz Wilrd14\'s access at any time from your TikTok account: ')}${em(revokePath)}${esc(', or by disconnecting TikTok inside Postiz.')}`,
      `${esc('You may request access to, correction of, or deletion of your personal data by emailing ')}${a(`mailto:${email}`, email)}${esc('.')}`,
    ]),
    h2('8. Security'),
    p(esc('The Service is served over HTTPS. Access to the dashboard is protected by authentication, and the database and server are accessible only to the operator. No method of transmission or storage is completely secure, but reasonable measures are taken to protect your data.')),
    h2('9. Children'),
    p(esc('The Service is not directed to children under 13, and we do not knowingly collect their personal data.')),
    h2('10. Changes to this policy'),
    p(esc('We may update this policy from time to time. Changes take effect when posted on this page with a new effective date.')),
    h2('11. Contact'),
    p(`${esc('Williams R. Villavizar')} · ${a(`mailto:${email}`, email)} · ${a(siteUrl, siteUrl)}`),
  ], [
    ['/terms', 'Terms of Service'],
    ['/', 'wilrd14.dev'],
    [postizUrl, 'Postiz Wilrd14'],
  ])
}

const ARTICLES = {
  terms: termsArticle,
  privacy: privacyArticle,
}

export function legalArticleHtml(id) {
  const render = ARTICLES[id]
  if (!render) throw new Error(`Unknown legal page: ${id}`)
  return render()
}

function staticNav(currentId) {
  const links = [
    ['terms', '/terms', 'Terms'],
    ['privacy', '/privacy', 'Privacy'],
  ]
  return `<nav class="legal-static-nav" aria-label="Legal">${links.map(([id, href, label]) => (
    `<a href="${href}"${id === currentId ? ' aria-current="page"' : ''}>${esc(label)}</a>`
  )).join('')}</nav>`
}

// Full document body for dist/<id>.html. Readable without JavaScript.
// Header/footer classes match the portfolio shell; React replaces #root on load.
export function legalStaticPageHtml(id) {
  const year = new Date().getFullYear()
  return `<div class="min-h-screen flex flex-col text-text-primary dark:text-dark-text-primary">
  <header class="border-b border-border dark:border-dark-border bg-bg/85 dark:bg-dark-bg/85">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-16 gap-4">
        <a href="/" class="flex items-center" aria-label="Williams — inicio">
          <img src="/brand/logo-monograma-oscuro.svg" alt="" class="h-8 w-auto dark:hidden" />
          <img src="/brand/logo-monograma-color.svg" alt="" class="h-8 w-auto hidden dark:block" />
        </a>
        ${staticNav(id)}
      </div>
    </div>
  </header>
  <main class="legal-static-main flex-1">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <article class="legal-prose">
${legalArticleHtml(id)}
      </article>
    </div>
  </main>
  <footer class="border-t border-border dark:border-dark-border bg-surface/60 dark:bg-dark-surface/60">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div class="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div class="text-center sm:text-left">
          <p class="text-sm text-text-secondary dark:text-dark-text-secondary">&copy; ${year} Williams R. Villavizar.</p>
          <p class="text-xs text-text-secondary/60 dark:text-dark-text-secondary/60 mt-1">${a(`mailto:${email}`, email)}</p>
        </div>
        <nav class="legal-static-nav" aria-label="Legal">
          <a href="/terms"${id === 'terms' ? ' aria-current="page"' : ''}>Terms of Service</a>
          <a href="/privacy"${id === 'privacy' ? ' aria-current="page"' : ''}>Privacy Policy</a>
        </nav>
      </div>
    </div>
  </footer>
</div>`
}

export function missingLegalPhrases(id, html) {
  const required = REQUIRED_PHRASES[id]
  if (!required) throw new Error(`Unknown legal page: ${id}`)
  return required.filter((phrase) => !html.includes(phrase))
}
