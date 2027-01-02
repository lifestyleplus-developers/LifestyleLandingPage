import { LEGAL_NAME, EMAIL, emailLink } from '../../_shared/company';
import { pageResponse } from '../../_shared/html';
import { app } from '../_app';

export const dynamic = 'force-static';

const subject = encodeURIComponent('Delete my Hotel ABM - Operations account');
const mailBody = encodeURIComponent(
  'Please delete my Hotel ABM - Operations account and its data.\r\n\r\nThe email address I sign in with:\r\nMy name:\r\nMy hotel:',
);

const body = `
<p>You can ask for your Hotel ABM - Operations account to be deleted in one of two ways: by email, or by asking an owner of your hotel.</p>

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
<p>An owner of your hotel can delete other people's accounts in the app under Menu › User Management. An owner can't delete their own account there: they can ask another owner or email us.</p>

<h2>What is deleted</h2>
<ul>
<li>Your name, email address and password</li>
<li>Your role and assigned hotel</li>
<li>Your push token</li>
</ul>

<h2>What is kept</h2>
<p>These are kept as long as ABM Group requires them.</p>
<ul>
<li><strong>Activity log entries, and records of rewards you issued to guests</strong>, with your name, because ABM Group needs them for audit.</li>
<li><strong>Expenses and campaigns you created or approved, and past notifications</strong>, with an ID number and no name.</li>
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
    description: 'How to delete your Hotel ABM - Operations account and data, by email or through an owner of your hotel.',
    h1: 'Delete your Hotel ABM - Operations account',
    body,
  });
