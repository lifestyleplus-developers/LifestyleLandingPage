export const UPDATED = '2 January 2027';

// Must match DELETION_WAIT_DAYS in abm-backend (accounts/deletion.py).
export const ACCOUNT_DELETE_DAYS = 30;

export const app = {
  name: 'Hotel ABM - Operations',
  basePath: '/abm',
  pages: [
    { label: 'Help', path: 'help' },
    { label: 'Privacy policy', path: 'privacy' },
    { label: 'Delete your account', path: 'delete-account' },
  ],
};
