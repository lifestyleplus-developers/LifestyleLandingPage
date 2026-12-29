import { LEGAL_NAME, ADDRESS, REPLY_TIME, emailLink, phoneLink } from '../../_shared/company';
import { pageResponse } from '../../_shared/html';
import {
  app,
  UPDATED,
  SERVER_LOCATION,
  FILES_LOCATION,
  BUSINESS_DELETE_DAYS,
  ACCOUNT_DELETE_DAYS,
} from '../_app';

export const dynamic = 'force-static';

const body = `
<p>Mise Tasks is an app for businesses and their staff, for tasks, task chats and attendance. It is run by ${LEGAL_NAME} ("we", "us"), ${ADDRESS}.</p>

<p>Privacy questions and requests: ${emailLink} or ${phoneLink}. We answer within ${REPLY_TIME}.</p>

<p>In the App Store, a partner publishes the app for us, so their name shows there as the seller.</p>

<h2>Who this is for</h2>
<p>Businesses use Mise Tasks to manage their staff's tasks and attendance. There is no public sign-up: your employer creates your account and decides what is recorded about your work. We store and process it for them.</p>

<h2>What we collect</h2>
<ul>
<li><strong>Your account:</strong> your name, username, role and outlet, and your password in a form that nobody can read, not even we.</li>
<li><strong>What you and your colleagues add:</strong> tasks, chat messages, photos, videos, documents and voice notes.</li>
<li><strong>Attendance:</strong> your check-in and check-out times, schedule, days off and leave.</li>
<li><strong>Reports:</strong> when you report a message or a person, we store who reported, who was reported, which message it was and when.</li>
<li><strong>For notifications:</strong> a push address for your phone, and the language you use the app in.</li>
<li><strong>App installation:</strong> IDs of the app's installation on your phone, used to send notifications and app updates.</li>
<li><strong>Internet address (IP address):</strong> our server uses it to limit how often someone can try to sign in. Our hosting company can keep it in its technical logs for a short time.</li>
</ul>
<p>We don't collect your phone number, email address, contacts or payment details in the app. We don't show ads, sell data, use analytics or track you in other apps.</p>
<p><strong>Location.</strong> The app never asks for your location. Photos are saved again before they are sent, without the place where they were taken. A video or a document is sent as it is, so it can carry details that your phone saved in it, such as where it was filmed. We don't read or use these details.</p>

<h2>How we collect it</h2>
<p>From what you, your colleagues and your employer enter in the app, from the shared check-in phone at your outlet, and from your phone when it connects to our server or when you allow notifications. The app opens the camera, microphone or your photos only when you add a photo, video or voice note, or when an admin sets the business logo.</p>

<h2>What we use it for</h2>
<ul>
<li>To show tasks, chats, attendance and the dashboard to the people in your business</li>
<li>To send notifications about tasks, messages and reminders</li>
<li>To let you sign in and to keep accounts safe</li>
<li>To look into reports about messages and people</li>
<li>To help you when you contact us</li>
</ul>
<p>We don't use it for anything else.</p>

<h2>Who can see it</h2>
<p><strong>In your business.</strong> The people on a task and your business's admins can see that task, its chat and its files. Admins can see everything in the business, attendance included. Your name shows on the shared check-in phone at your outlet. Other businesses never see your data.</p>
<p><strong>Us.</strong> When someone reports a message or a person, we can read the reported message, to act on the report. We don't tell anyone in your business who reported it.</p>
<p><strong>Companies that help us run the app.</strong> They may use the data only to provide their service to us, and must protect it at least as well as this policy says.</p>
<ul>
<li>Railway: runs our server</li>
<li>MongoDB Atlas: stores our database</li>
<li>Cloudflare: stores photos, videos, documents and voice notes</li>
<li>Expo: sends notifications and app updates</li>
<li>Apple and Google: deliver notifications to your phone</li>
</ul>
<p>We give data to anyone else only if the law requires it.</p>

<h2>Where it is stored</h2>
<p>Our server and database are in ${SERVER_LOCATION}. Files are stored in the ${FILES_LOCATION} region. Expo, Apple and Google can also handle notifications and app updates in other countries.</p>

<h2>How we keep it safe</h2>
<ul>
<li>The app and our server talk only over encrypted connections.</li>
<li>Passwords are stored only as a one-way hash, so nobody can read them.</li>
<li>Files are not public. The app opens them with links that stop working after a short time.</li>
<li>Your sign-in is kept in your phone's secure storage.</li>
<li>Each business's data is kept apart from every other business's.</li>
</ul>
<p>No system is perfectly safe. If we learn that someone got at your data without permission, we tell you or your employer, and the authorities where the law asks for it.</p>

<h2>How long we keep it</h2>
<table>
<thead>
<tr><th scope="col">What</th><th scope="col">How long</th></tr>
</thead>
<tbody>
<tr><td>Photos, videos, documents and voice notes in chats</td><td>180 days, or until your account is deleted if that is sooner</td></tr>
<tr><td>Chat messages</td><td>Until your account is deleted, an admin deletes the message, or your business's data is deleted</td></tr>
<tr><td>Files attached to a task</td><td>Until no task uses them</td></tr>
<tr><td>Check-in and check-out times, days off and leave</td><td>While your business uses Mise Tasks. If your account is deleted, 5 years from that day, because employers have to keep attendance registers</td></tr>
<tr><td>Tasks and reports</td><td>While your business uses Mise Tasks</td></tr>
<tr><td>Everything, when your business stops using Mise Tasks</td><td>Up to ${BUSINESS_DELETE_DAYS} days after it stops</td></tr>
</tbody>
</table>

<h2>Deleting your account and data</h2>
<p><strong>In the app:</strong> open More › Delete account and enter your password. Deleting is final.</p>
<p><strong>Without the app:</strong> write to ${emailLink}. The page <a href="${app.basePath}/delete-account">Delete your account</a> says what to write. We delete the account within ${ACCOUNT_DELETE_DAYS} days.</p>
<p><strong>What is deleted:</strong> your name, username, password and notification address, your chat messages, and the photos, videos, documents and voice notes in them.</p>
<p><strong>What is kept:</strong></p>
<ul>
<li>Completed and failed tasks, with "Deleted user" in place of your name, and files attached to a task. Open tasks move to the other people on them, or to an admin.</li>
<li>Your check-in and check-out times, days off and leave, with your name, for 5 years. Only the admins of your business can see them.</li>
<li>A record that the account was deleted. It has ID numbers and no name.</li>
</ul>
<p>If your admin removes you from the team, you can't sign in any more, but your data stays with your business. To have your account deleted as well, write to us.</p>

<h2>Your choices and rights</h2>
<ul>
<li><strong>See or correct your data:</strong> you see your own tasks and chats in the app. For the rest, ask your admin or write to us.</li>
<li><strong>Take back a permission:</strong> turn off the camera, microphone, photos or notifications in your phone's settings at any time. The rest of the app keeps working.</li>
<li><strong>Take back your consent:</strong> delete your account, as described above.</li>
<li><strong>Complain:</strong> write to us. We answer within ${REPLY_TIME}.</li>
</ul>

<h2>Children</h2>
<p>Mise Tasks is for people at work who are 18 or older. It is not meant for children.</p>

<h2>Changes</h2>
<p>If this policy changes, we update this page and the date at the top.</p>
`;

export const GET = () =>
  pageResponse({
    app,
    current: 'privacy',
    title: 'Privacy policy for Mise Tasks',
    description: 'What Mise Tasks collects, why, who can see it, how long it is kept and how to delete it.',
    h1: 'Privacy policy for Mise Tasks',
    updated: UPDATED,
    body,
  });
