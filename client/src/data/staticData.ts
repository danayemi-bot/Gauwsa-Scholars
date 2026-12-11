import gauphoto from '../assets/gauphoto.png';

export interface MemberItem {
  id: string;
  userId: string;
  name: string;
  regNo: string;
  phoneNo: string;
  course: string;
  role: string;
  createdAtMs: number;
}

export interface MediaItem {
  id: string;
  url: string;
  title: string | null;
  type: 'IMAGE';
  userId: string;
  username: string;
  authorName: string;
  createdAtMs: number;
}

export interface MessageItem {
  id: string;
  content: string;
  userId: string;
  username: string;
  authorName: string;
  createdAtMs: number;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  createdBy: string;
  createdAtMs: number;
}

export interface AssociationProfileData {
  realName: string;
  nickname: string;
  firstBorn: string;
  lastBorn: string;
  mostHandsome: string;
  mostBeautiful: string;
  sharpGirl: string;
  sharpBoy: string;
  lifeOfTheParty: string;
  theSponsor: string;
  bestChineseSpeakers: string;
  bestMoment: string;
  worstMoment: string;
  mostChaotic: string;
  treasurersNightmare: string;
}

const now = Date.now();

export const DATA_VERSION = '2026-12-11-v1';

export const INITIAL_MEMBERS: MemberItem[] = [];

export const INITIAL_MEDIA: MediaItem[] = [
  {
    id: 'seed_media_1',
    url: gauphoto,
    title: 'Garissa University Campus Welcome',
    type: 'IMAGE',
    userId: 'seed_chair',
    username: 'gauwsa_official',
    authorName: 'GAUWSA Media',
    createdAtMs: now - 86400000 * 5,
  },
];

export const INITIAL_MESSAGES: MessageItem[] = [
  {
    id: 'seed_msg_1',
    content: 'Karibuni to the GAUWSA Portal! Feel free to introduce yourself and connect with fellow students.',
    userId: 'seed_chair',
    username: 'gauwsa_chair',
    authorName: 'Abdirahman Mohamed',
    createdAtMs: now - 3600000 * 5,
  },
  {
    id: 'seed_msg_2',
    content: 'Remember to add your student profile in the Members Directory so we can keep our records organized.',
    userId: 'seed_secretary',
    username: 'gauwsa_sec',
    authorName: 'Yusuf Ibrahim',
    createdAtMs: now - 3600000 * 2,
  },
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'seed_notif_1',
    title: 'Welcome to GAUWSA Community Portal',
    message:
      'Explore the Members Directory, Hall of Fame, Photo Gallery, and Association Chat. Stay connected and informed all semester!',
    createdBy: 'seed_chair',
    createdAtMs: now - 86400000 * 2,
  },
];

export const INITIAL_ASSOCIATION_PROFILE: AssociationProfileData = {
  realName: 'Garissa University Wailwana Students Association',
  nickname: 'GAUWSA Family',
  firstBorn: 'Class of 2022 Pioneers',
  lastBorn: 'Newest Freshers Intake',
  mostHandsome: 'Awaiting votes...',
  mostBeautiful: 'Awaiting votes...',
  sharpGirl: 'Awaiting votes...',
  sharpBoy: 'Awaiting votes...',
  lifeOfTheParty: 'Awaiting votes...',
  theSponsor: 'Awaiting votes...',
  bestChineseSpeakers: 'Awaiting votes...',
  bestMoment: 'Annual Cultural Day & Freshers Welcoming Meetup at Garissa University.',
  worstMoment: 'Exam week power outages before morning papers!',
  mostChaotic: 'Debate nights before association elections',
  treasurersNightmare: 'Chasing late semester contributions during events',
};
