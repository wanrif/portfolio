export interface ContactItem {
  id: 'email' | 'linkedin' | 'github' | 'cv';
  labelKey:
    | 'contact_label_email'
    | 'contact_label_linkedin'
    | 'contact_label_github'
    | 'contact_label_cv';
  href: string;
  displayValue: string;
  highlight?: boolean;
  external?: boolean;
}

export const CV_URL = 'https://drive.proton.me/urls/253KWW5VM4#Tw7dKlEuPOPr';
export const GITHUB_URL = 'https://github.com/wanrif';

export const CONTACT_ITEMS: ContactItem[] = [
  {
    id: 'email',
    labelKey: 'contact_label_email',
    href: 'mailto:redwan_work@pm.me',
    displayValue: 'redwan_work@pm.me',
    external: false,
  },
  {
    id: 'linkedin',
    labelKey: 'contact_label_linkedin',
    href: 'https://www.linkedin.com/in/wanrif/',
    displayValue: 'linkedin.com/in/wanrif',
    external: true,
  },
  {
    id: 'github',
    labelKey: 'contact_label_github',
    href: GITHUB_URL,
    displayValue: 'github.com/wanrif',
    external: true,
  },
  {
    id: 'cv',
    labelKey: 'contact_label_cv',
    href: CV_URL,
    displayValue: 'Proton Drive',
    highlight: true,
    external: true,
  },
];
