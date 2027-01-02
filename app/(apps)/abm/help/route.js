import { LEGAL_NAME, ADDRESS, REPLY_TIME, emailLink, phoneLink } from '../../_shared/company';
import { pageResponse } from '../../_shared/html';
import { app } from '../_app';

export const dynamic = 'force-static';

const body = `
<h2>Contact us</h2>
<address>
Email: ${emailLink}<br>
Phone: ${phoneLink}<br>
${LEGAL_NAME}, ${ADDRESS}
</address>
<p>We answer within ${REPLY_TIME}. Tell us the email address you sign in with (the sign-in screen calls it "Username"), your name and your hotel. Also tell us your phone model and its iOS or Android version, and describe the problem. Never send us your password.</p>

<h2>Common questions</h2>

<h3>I can't sign in.</h3>
<p>Ask an owner of your hotel to confirm the email address you sign in with. If you have been given a sign-in that doesn't work, write to us. If you are an owner, write to us.</p>

<h3>I don't get notifications.</h3>
<p>Check that notifications are allowed for Hotel ABM - Operations in your phone's settings, and that you are signed in to the app.</p>

<h3>I want my account or data deleted.</h3>
<p>Ask an owner of your hotel to delete your account, or email us. Owners can delete other people's accounts in the app under Menu › User Management. An owner can't delete their own account there: they can ask another owner or email us. See <a href="${app.basePath}/delete-account">Delete your account</a>.</p>

<h3>What do you do with my data?</h3>
<p>Read our <a href="${app.basePath}/privacy">Privacy policy</a>.</p>

<h3>I am a hotel guest and have a question about my data.</h3>
<p>Guest records belong to ABM Group. Send your request to ABM Group, and we will help them fulfil it.</p>
`;

export const GET = () =>
  pageResponse({
    app,
    current: 'help',
    title: 'Hotel ABM - Operations help and support',
    description: 'Contact us, and answers to common questions about Hotel ABM - Operations.',
    h1: 'Hotel ABM - Operations help',
    body,
  });
