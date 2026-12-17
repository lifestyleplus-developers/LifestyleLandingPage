'use client';

import Image from 'next/image';
import GlassTile from './GlassTile';

/**
 * Messages from people who have met our work, oldest first. They hint at what
 * we make without ever saying it. Times climb a minute or two at a time so the
 * stack reads like a real inbox.
 */
export const INTRO_NOTIFICATIONS = [
  { avatar: '/avatars/women-44.webp', name: 'a familiar stranger', time: '10:21 am', body: 'hey, who built your app?' },
  { avatar: '/avatars/men-32.webp', name: 'the one who said no', time: '10:22 am', body: 'someone just sent me your site. how is it this fast?' },
  { avatar: '/avatars/women-68.webp', name: 'your old boss', time: '10:24 am', body: "wait, you automated all of that? we're still on spreadsheets." },
  { avatar: '/avatars/men-75.webp', name: 'the investor who passed', time: '10:25 am', body: 'that demo you sent felt like magic. who made it?' },
];

/**
 * Lock-screen style notification stack for the hero. `index` is the newest
 * card. Collapsed, earlier cards peek out below it; `expanded` fans them out
 * into a list, newest on top. Cards reuse the menu's glass tile.
 */
export default function NotificationStack({ index, expanded }) {
  const cards = INTRO_NOTIFICATIONS.slice(0, index + 1).map((item, i) => ({ item, i, depth: index - i }));

  return (
    <div className={`notif-stack ${expanded ? 'notif-stack-open' : ''}`} style={{ '--notif-count': cards.length }}>
      {cards.map(({ item, i, depth }) => (
        <GlassTile key={i} className="notif-card" style={{ '--depth': depth }}>
          <span className="notif-avatar">
            <Image src={item.avatar} alt="" width={44} height={44} unoptimized loading="eager" decoding="async" className="notif-avatar-img" />
          </span>
          <span className="notif-text">
            <span className="notif-head">
              <span className="notif-title">{item.name}</span>
              <span className="notif-time">{item.time}</span>
            </span>
            <span className="notif-body">{item.body}</span>
          </span>
        </GlassTile>
      ))}
    </div>
  );
}
