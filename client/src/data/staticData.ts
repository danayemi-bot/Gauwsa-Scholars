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

export const DATA_VERSION = '2026-12-11-v3';

export const INITIAL_MEMBERS: MemberItem[] = [];

export const INITIAL_MEDIA: MediaItem[] = [
  {
    id: 'seed_media_1',
    url: gauphoto,
    title: 'Garissa University Campus Welcome',
    type: 'IMAGE',
    userId: 'admin',
    username: 'gauwsa_official',
    authorName: 'GAUWSA Admin',
    createdAtMs: now - 86400000 * 5,
  },
];

export const INITIAL_MESSAGES: MessageItem[] = [
  {
    id: 'seed_msg_1',
    content: 'Karibuni to the GAUWSA Portal! Feel free to introduce yourself and connect with fellow students.',
    userId: 'admin',
    username: 'gauwsa_admin',
    authorName: 'GAUWSA Admin',
    createdAtMs: now - 3600000 * 5,
  },
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'seed_notif_1',
    title: 'Welcome to GAUWSA Community Portal',
    message:
      'Explore the Members Directory, Hall of Fame, Photo Gallery, and Association Chat. Stay connected and informed all semester!',
    createdBy: 'admin',
    createdAtMs: now - 86400000 * 2,
  },
];

export const INITIAL_ASSOCIATION_PROFILE: AssociationProfileData = {
  realName: 'Garissa University Wailwana Students Association',
  nickname: '',
  firstBorn: '',
  lastBorn: '',
  mostHandsome: '',
  mostBeautiful: '',
  sharpGirl: '',
  sharpBoy: '',
  lifeOfTheParty: '',
  theSponsor: '',
  bestChineseSpeakers: '',
  bestMoment: '',
  worstMoment: '',
  mostChaotic: '',
  treasurersNightmare: '',
};
