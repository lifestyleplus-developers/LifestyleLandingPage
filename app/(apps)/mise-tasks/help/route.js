import { LEGAL_NAME, ADDRESS, REPLY_TIME, emailLink, phoneLink } from '../../_shared/company';
import { pageResponse } from '../../_shared/html';
import { app, REPORT_HOURS } from '../_app';

export const dynamic = 'force-static';

const body = `
<h2>Contact us</h2>
<address>
Email: ${emailLink}<br>
Phone: ${phoneLink}<br>
${LEGAL_NAME}, ${ADDRESS}
</address>
<p>We answer within ${REPLY_TIME}. Tell us your username and the name of your business. Never send us your password.</p>

<h2>Common questions</h2>

<h3>I can't sign in.</h3>
<p>Ask your admin to check your username or to set a new password for you. If you are the admin, write to us.</p>

<h3>It says that my business account is suspended.</h3>
<p>Your admin can contact us at the address above.</p>

<h3>I don't get notifications.</h3>
<p>In the app, open More. If you see "Notifications: Off", tap Open Settings and allow them.</p>

<h3>How do I leave the kiosk?</h3>
<p>Tap the lock at the top and enter an admin's password.</p>

<h3>I want to report a message or a person.</h3>
<p>In the chat, hold the message and choose Report message or Report person. We and your admins are told. The person you report is not. You can also write to us. We look at every report within ${REPORT_HOURS} hours, and remove content and people that break the <a href="${app.basePath}/terms">Terms of use</a>.</p>

<h3>Someone bothers me in a chat.</h3>
<p>Report them as above and tell your admin. An admin can delete messages, take the person off the task or remove them from the business.</p>

<h3>I want to delete my account.</h3>
<p>In the app, open More › Delete account and enter your password. It can't be undone. If you can't open the app, see <a href="${app.basePath}/delete-account">Delete your account</a>.</p>

<h3>What do you do with my data?</h3>
<p>Read our <a href="${app.basePath}/privacy">Privacy policy</a>.</p>

<h3>I want Mise Tasks for my business.</h3>
<p>Write to us and we will set it up. There is no sign-up in the app.</p>
`;

export const GET = () =>
  pageResponse({
    app,
    current: 'help',
    title: 'Mise Tasks help and support',
    description: 'Contact us, and answers to common questions about Mise Tasks.',
    h1: 'Mise Tasks help',
    body,
  });
