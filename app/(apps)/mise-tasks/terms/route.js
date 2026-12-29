import { LEGAL_NAME, ADDRESS, emailLink, phoneLink } from '../../_shared/company';
import { pageResponse } from '../../_shared/html';
import { app, UPDATED, REPORT_HOURS } from '../_app';

export const dynamic = 'force-static';

const body = `
<p>Mise Tasks is run by ${LEGAL_NAME} ("we", "us"), ${ADDRESS}. Contact: ${emailLink} or ${phoneLink}.</p>

<p>By signing in, you accept these terms and the <a href="${app.basePath}/privacy">Privacy policy</a>. If you don't accept them, don't use the app.</p>

<h2>Your account</h2>
<p>Your employer creates your account for your work. You must be 18 or older. Keep your password to yourself. Your employer can change or remove your access.</p>

<h2>What you may not post</h2>
<p><strong>There is no tolerance for objectionable content or abusive people in Mise Tasks.</strong> This holds for tasks, chats, photos, videos, documents and voice notes. You may not post anything that:</p>
<ul>
<li>threatens, bullies or harasses anyone</li>
<li>is hateful, or insults people for their religion, caste, gender, race, disability or sexual orientation</li>
<li>is sexual, or shows a private or intimate picture of someone</li>
<li>sexualises, abuses or puts children in danger in any way</li>
<li>shows or encourages violence, self-harm, terrorism or crime</li>
<li>shares someone's private information, or a photo of them, without a good work reason</li>
<li>belongs to someone else and that you have no right to share</li>
<li>is spam, a scam or harmful software</li>
</ul>

<h2>Reporting, and what we do about it</h2>
<p>To report a message or a person, hold the message in the chat and choose Report message or Report person, or write to ${emailLink}. The person you report is not told.</p>
<p>We look at every report within ${REPORT_HOURS} hours. If content breaks these terms, we remove it, and we close the account of the person who posted it. We tell the police where the law asks for it. Your business's admins are told about reports from the chat too, and can delete messages and remove people at any time.</p>

<h2>Your content</h2>
<p>What you post stays yours or your employer's. You allow us to store it and to show it to the people in your business, only to run the app.</p>

<h2>Using the app fairly</h2>
<p>Don't try to get into other people's accounts or other businesses' data, and don't disturb or overload the service.</p>

<h2>The service</h2>
<p>We work to keep the app available and correct, but we can't promise that it never fails. Attendance numbers in the app are a help for your employer, not a legal record of your pay.</p>

<h2>Ending your use</h2>
<p>You can delete your account at any time. <a href="${app.basePath}/delete-account">Delete your account</a> says how. We can close an account that breaks these terms.</p>

<h2>Changes and law</h2>
<p>If these terms change, we update this page and the date at the top. The law of India applies.</p>
`;

export const GET = () =>
  pageResponse({
    app,
    current: 'terms',
    title: 'Terms of use for Mise Tasks',
    description: 'The rules for using Mise Tasks, and what you may not post.',
    h1: 'Terms of use for Mise Tasks',
    updated: UPDATED,
    body,
  });
