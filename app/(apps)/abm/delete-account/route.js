import { LEGAL_NAME, EMAIL, emailLink } from '../../_shared/company';
import { pageResponse } from '../../_shared/html';
import { app, ACCOUNT_DELETE_DAYS } from '../_app';

export const dynamic = 'force-static';

const subject = encodeURIComponent('Delete my Hotel ABM - Operations account');
const mailBody = encodeURIComponent(
  'Please delete my Hotel ABM - Operations account and its data.\r\n\r\nThe email address I sign in with:\r\nMy name:\r\nMy hotel:',
);

const body = `
<p>You can delete your Hotel ABM - Operations account in the app, by email, or by asking an owner of your hotel.</p>

<h2>In the app</h2>
<ol>
<li>Open Menu › Delete My Account.</li>
<li>Check the date your account will be deleted, which is ${ACCOUNT_DELETE_DAYS} days from today. Then tap Delete Account.</li>
<li>You are signed out straight away.</li>
</ol>
<p><strong>If you change your mind,</strong> sign in before that date. This cancels the deletion, and the app tells you so.</p>
<p><strong>If you want it deleted sooner,</strong> email us as described below. You don't have to wait ${ACCOUNT_DELETE_DAYS} days.</p>
<p><strong>If you want us to confirm</strong> when your account has been deleted, email us.</p>
<p><strong>If you are the only owner,</strong> first make someone else an owner under Menu › User Management.</p>
<p>If you don't see Delete My Account, update the app or email us.</p>

<h2>By email</h2>
<p>Send us an email with the email address you sign in with, your name and your hotel.</p>
<p><a class="button" href="mailto:${EMAIL}?subject=${subject}&amp;body=${mailBody}">Request account deletion by email</a></p>
<p>If the button doesn't work, write to ${emailLink} with the subject "Delete my Hotel ABM - Operations account".</p>
<ol>
<li>You send the email.</li>
<li>We check with you or with an owner of your hotel that the account is yours.</li>
<li>We delete it and tell you when it is done.</li>
</ol>

<h2>Ask an owner</h2>
<p>An owner of your hotel can delete other people's accounts in the app under Menu › User Management. This deletes the account at once. Owners delete their own account with Menu › Delete My Account.</p>

<h2>What is deleted</h2>
<ul>
<li>Your name, email address and password</li>
<li>Your role and assigned hotel</li>
<li>Your push token</li>
<li>Your past notifications</li>
</ul>

<h2>What is kept</h2>
<p>These are kept as long as ABM Group requires them.</p>
<ul>
<li><strong>Activity log entries, and records of rewards you issued to guests</strong>, with your name, because ABM Group needs them for audit.</li>
<li><strong>Expenses and campaigns you created or approved</strong>, with an ID number and no name.</li>
</ul>

<h2>Deleting only some of your data</h2>
<p>If you only want some of your data deleted, write to ${emailLink}. You don't have to delete your account for it.</p>

<p>Hotel ABM - Operations is operated by ${LEGAL_NAME}. Read our <a href="${app.basePath}/privacy">Privacy policy</a>.</p>
`;

export const GET = () =>
  pageResponse({
    app,
    current: 'delete-account',
    title: 'Delete your Hotel ABM - Operations account',
    description: 'How to delete your Hotel ABM - Operations account and data, in the app, by email or through an owner of your hotel.',
    h1: 'Delete your Hotel ABM - Operations account',
    body,
  });
