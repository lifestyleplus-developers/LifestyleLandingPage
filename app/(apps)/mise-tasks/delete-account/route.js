import { LEGAL_NAME, EMAIL, emailLink } from '../../_shared/company';
import { pageResponse } from '../../_shared/html';
import { app, ACCOUNT_DELETE_DAYS } from '../_app';

export const dynamic = 'force-static';

const subject = encodeURIComponent('Delete my Mise Tasks account');
const mailBody = encodeURIComponent(
  'Please delete my Mise Tasks account and its data.\r\n\r\nMy username:\r\nMy name:\r\nName of my business:',
);

const body = `
<p>You can delete your account in two ways. Both are free, and deleting is final.</p>

<h2>Without the app</h2>
<p>Send us an email with your username and the name of your business. You don't need the app for this.</p>
<p><a class="button" href="mailto:${EMAIL}?subject=${subject}&amp;body=${mailBody}">Request account deletion by email</a></p>
<p>If the button doesn't work, write to ${emailLink} with the subject "Delete my Mise Tasks account".</p>
<ol>
<li>You send the email.</li>
<li>We check with you or with an admin of your business that the account is yours.</li>
<li>We delete it within ${ACCOUNT_DELETE_DAYS} days of your email, and tell you when it is done.</li>
</ol>

<h2>In the app</h2>
<ol>
<li>Open More › Delete account.</li>
<li>Read what is deleted and what is kept.</li>
<li>Enter your password and tap Delete account. The account is deleted at once.</li>
</ol>
<p><strong>If you are the only admin</strong> of a business with other people in it, first make someone else an admin under More › Staff. If you want to close the whole business, write to us.</p>

<h2>What is deleted</h2>
<ul>
<li>Your name, username and password</li>
<li>Your notification address</li>
<li>Your chat messages, and the photos, videos, documents and voice notes in them</li>
</ul>

<h2>What is kept</h2>
<ul>
<li><strong>Tasks,</strong> with "Deleted user" in place of your name, and files attached to a task. Open tasks move to the other people on them, or to an admin.</li>
<li><strong>Check-in and check-out times, days off and leave,</strong> with your name, for 5 years after the account is deleted. Employers have to keep attendance registers. Only the admins of your business can see them. After 5 years they are deleted too.</li>
<li><strong>A record that the account was deleted.</strong> It has ID numbers and no name.</li>
</ul>

<h2>Deleting only some of your data</h2>
<p>An admin can delete a chat message: hold it and choose Delete message. For anything else, write to ${emailLink}. You don't have to delete your account for it.</p>

<h2>Deleting a whole business</h2>
<p>An admin of the business can write to us. We delete the business and everything in it.</p>

<p>Mise Tasks is run by ${LEGAL_NAME}. Read our <a href="${app.basePath}/privacy">Privacy policy</a>.</p>
`;

export const GET = () =>
  pageResponse({
    app,
    current: 'delete-account',
    title: 'Delete your Mise Tasks account',
    description: 'How to delete your Mise Tasks account and data, in the app or by email.',
    h1: 'Delete your Mise Tasks account',
    body,
  });
