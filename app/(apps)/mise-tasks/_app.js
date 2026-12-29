// These are promises the pages make, so change them only when they stay true.
export const UPDATED = '29 December 2026';
export const SERVER_LOCATION = 'Singapore';
export const FILES_LOCATION = 'Asia Pacific';
export const BUSINESS_DELETE_DAYS = 90;
export const ACCOUNT_DELETE_DAYS = 7;
export const REPORT_HOURS = 24;

export const app = {
  name: 'Mise Tasks',
  basePath: '/mise-tasks',
  pages: [
    { label: 'Help', path: 'help' },
    { label: 'Privacy policy', path: 'privacy' },
    { label: 'Delete your account', path: 'delete-account' },
    { label: 'Terms of use', path: 'terms' },
  ],
};
