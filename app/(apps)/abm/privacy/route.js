import { LEGAL_NAME, ADDRESS, REPLY_TIME, emailLink, phoneLink } from '../../_shared/company';
import { pageResponse } from '../../_shared/html';
import { app, UPDATED, ACCOUNT_DELETE_DAYS } from '../_app';

export const dynamic = 'force-static';

const body = `
<p>This policy explains how the Hotel ABM - Operations app ("the app") handles information. The app is operated by ${LEGAL_NAME} ("we", "us"), ${ADDRESS}, for authorized staff of ABM Group. It is not intended for the general public or for children.</p>

<h2>Information we collect</h2>
<p><strong>Staff account information.</strong> Your name, email address (used to sign in; the sign-in screen labels it "Username"), role (owner, manager or staff) and assigned hotel. Your password is stored only as a one-way hash that nobody can read.</p>
<p><strong>Sign-in details.</strong> Your sign-in tokens, and the name, email address and role of the person signed in, are kept in your phone's secure storage.</p>
<p><strong>Notifications.</strong> A push token for your phone, used only to deliver notifications to you.</p>
<p><strong>Business data shown in the app.</strong> The app displays hotel operations data from ABM Group's property management system, including bookings, room status, revenue figures, and guest records such as names, phone numbers, stay history, loyalty points and messaging history. This data belongs to ABM Group. We process it only to provide the app to its staff.</p>
<p><strong>Activity records.</strong> Actions staff take in the app on campaigns and expenses, such as approving a campaign or adding an expense, are logged for audit purposes, with the person's name.</p>
<p><strong>Records you create.</strong> Expenses and campaigns are stored with the ID number of the account that created or approved them. When you issue a reward to a guest, your name and ID number are stored with it.</p>

<h2>How we use information</h2>
<ul>
<li>To authenticate staff and control access by role and hotel.</li>
<li>To display and manage hotel operations, guest and loyalty data.</li>
<li>To send notifications, such as report-ready alerts.</li>
<li>To keep the service secure and to investigate problems.</li>
</ul>
<p>We do not sell personal information. The app contains no advertising and no third-party analytics or tracking.</p>

<h2>Sharing</h2>
<p>We share information only with service providers that run the app, acting on our instructions: cloud hosting and database providers, Expo (push notification delivery), Apple and Google (push notification and app distribution services), and Meta (WhatsApp Business messaging sent to guests by ABM Group). We may also disclose information if required by law.</p>

<h2>Storage and security</h2>
<p>Data is transmitted over encrypted connections. Sign-in tokens are kept in the phone's secure storage. Access is limited by role and hotel. No system is perfectly secure, but we work to protect your information.</p>

<h2>Retention and deletion</h2>
<p>We keep staff account data while the account is active. Business data is kept as long as ABM Group requires it. To request access to or correction of your account data, email us at the address below. Guest data requests should be made to ABM Group, which we will help to fulfil.</p>
<p><strong>Deleting your account.</strong> In the app, open Menu › Delete My Account. You are signed out straight away, and your account is deleted ${ACCOUNT_DELETE_DAYS} days later. Signing in before then cancels the deletion. Until then we keep your account data, but we remove your push token as soon as you ask. To have your account deleted sooner, email us at the address below.</p>
<p>You can also email us without using the app, or ask an owner of your hotel. Owners can delete other people's accounts at once under Menu › User Management. See <a href="${app.basePath}/delete-account">Delete your account</a>.</p>
<p><strong>Deleted with the account:</strong> name, email address, password, role, assigned hotel, push token and past notifications.</p>
<p><strong>Kept after deletion, as long as ABM Group requires it:</strong></p>
<ul>
<li>Activity log entries, and records of rewards the person issued to guests, with the person's name, because ABM Group needs them for audit.</li>
<li>Expenses and campaigns the person created or approved, with an ID number and no name.</li>
</ul>

<h2>Children</h2>
<p>The app is for adult hotel staff and is not directed to children.</p>

<h2>Changes</h2>
<p>We may update this policy and will change the date above when we do.</p>

<h2>Contact</h2>
<address>
${LEGAL_NAME}<br>
Email: ${emailLink}<br>
Phone: ${phoneLink}<br>
${ADDRESS}
</address>
<p>We answer within ${REPLY_TIME}.</p>
`;

export const GET = () =>
  pageResponse({
    app,
    current: 'privacy',
    title: 'Privacy policy for Hotel ABM - Operations',
    description: 'What Hotel ABM - Operations collects, why, who can see it, how long it is kept and how to delete it.',
    h1: 'Privacy policy for Hotel ABM - Operations',
    updated: UPDATED,
    body,
  });
