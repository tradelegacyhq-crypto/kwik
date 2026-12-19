export const REFERRAL_CODE = 'Metaiske';
export const REFERRAL_URL = 'https://kwik.trade/signup?referralCode=Metaiske';
export const BACKDROP_IMAGE_URL = '/src/assets/images/kwik_fintech_backdrop_1797672820351.jpg';
export const MEMOJI_AVATAR_URL = '/src/assets/images/metaiske_memoji_avatar_1797673860100.jpg';

export type PolicyKey = 'privacy' | 'terms' | 'risk';

export interface PolicyDocument {
  title: string;
  updated: string;
  sections: Array<{
    heading: string;
    body: string;
  }>;
}

export const POLICY_DOCUMENTS: Record<PolicyKey, PolicyDocument> = {
  privacy: {
    title: 'Privacy Policy',
    updated: 'Updated December 2026',
    sections: [
      {
        heading: 'No Personal Data Collected Here',
        body: 'This landing page does not ask for your name, email address, phone number, payment details, or account password. No signup form or tracking database is hosted on this site.',
      },
      {
        heading: 'External Redirect Notice',
        body: 'When you select Continue to Kwik Trade, your browser navigates directly to kwik.trade with the referral parameter included in the URL. Any information you provide after leaving this page is governed by Kwik Trade’s own privacy policy.',
      },
      {
        heading: 'Advertising & Cookies',
        body: 'This page uses only essential browser memory to operate the clipboard copy control. Standard analytics or ad-platform parameters appended by a referring link are handled by your browser in accordance with platform settings.',
      },
    ],
  },
  terms: {
    title: 'Terms of Service',
    updated: 'Updated December 2026',
    sections: [
      {
        heading: 'Independent Referral Page',
        body: 'Metaiske is an independent referral landing page and is not owned, operated, or officially endorsed as a corporate website by any brokerage or exchange. Using the referral link passes code Metaiske to the destination signup page.',
      },
      {
        heading: 'No Financial or Legal Advice',
        body: 'All content presented here is strictly informational. Nothing on this page constitutes investment advice, a recommendation to buy or sell any financial instrument, or a promise of returns.',
      },
      {
        heading: 'User Responsibility & Eligibility',
        body: 'Before creating an account or depositing funds on any third-party platform, you are responsible for verifying the platform’s terms, fee schedule, licensing, and whether its services are permitted in your jurisdiction.',
      },
    ],
  },
  risk: {
    title: 'Risk Disclosure',
    updated: 'Updated December 2026',
    sections: [
      {
        heading: 'Risk of Capital Loss',
        body: 'Trading financial markets—including equities, derivatives, commodities, and foreign exchange—carries a substantial risk of loss and is not suitable for every individual. You should never commit funds that you cannot afford to lose.',
      },
      {
        heading: 'No Guaranteed Results',
        body: 'Market conditions change rapidly and past performance does not guarantee future outcomes. Independent referral links do not reduce market risk or imply assured profitability.',
      },
      {
        heading: 'Regulatory Verification',
        body: 'Financial regulations differ by country and region. Regulatory authorities in certain jurisdictions caution investors to confirm authorization and registration directly with official bodies before engaging with online trading platforms.',
      },
    ],
  },
};

export const OVERVIEW_ITEMS = [
  {
    index: '01.',
    title: 'Multi-Market Interface',
    description:
      'Kwik Trade lists access to global and domestic markets including equities, indices, commodities, and forex through a single account portal.',
  },
  {
    index: '02.',
    title: 'Order & Risk Controls',
    description:
      'Review live market quotes, manage watchlists, and configure standard order parameters such as Stop Loss and Take Profit directly in the platform.',
  },
  {
    index: '03.',
    title: 'Verify Before Depositing',
    description:
      'Always read the platform terms, applicable fee structures, and local regulatory guidance independently before opening or funding a live account.',
  },
];
