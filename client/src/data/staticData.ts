import gauphoto from '../assets/gauphoto.png';
import meetingPhoto1 from '../../../public/assets/aistudio/fhont_WhatsApp_Image_2026-12-13_at_6.27.13_AM_423d29e9.jpeg';
import meetingPhoto2 from '../../../public/assets/aistudio/kptwt_WhatsApp_Image_2026-12-13_at_6.27.12_AM_74096f5a.jpeg';
import meetingPhoto3 from '../../../public/assets/aistudio/ljklc_WhatsApp_Image_2026-12-13_at_6.27.13_AM_ea70e308.jpeg';
import meetingPhoto4 from '../../../public/assets/aistudio/nyqch_WhatsApp_Image_2026-12-13_at_6.27.12_AM_4c774f1c.jpeg';
import meetingPhoto5 from '../../../public/assets/aistudio/sojuy_WhatsApp_Image_2026-12-13_at_6.27.12_AM_bf038e62.jpeg';
import meetingPhoto6 from '../../../public/assets/aistudio/uffff_WhatsApp_Image_2026-12-13_at_6.27.13_AM_212f480d.jpeg';
import meetingPhoto7 from '../../../public/assets/aistudio/WhatsApp_Image_2026-12-13_at_6.27.12_AM_320facce.jpeg';
import eid2024Photo from '../../../public/assets/aistudio/image_0b8e362e.png';
import gauwsaLogoGallery from '../../../public/assets/aistudio/image_76f30d10.png';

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

export const DATA_VERSION = '2026-12-13-v7';

export const INITIAL_MEMBERS: MemberItem[] = [];

export const INITIAL_MEDIA: MediaItem[] = [
  {
    id: 'seed_gauwsa_logo',
    url: gauwsaLogoGallery,
    title: 'GAUWSA LOGO',
    type: 'IMAGE',
    userId: 'admin',
    username: 'gauwsa_official',
    authorName: 'GAUWSA Admin',
    createdAtMs: now + 60000,
  },
  {
    id: 'seed_eid_2024',
    url: eid2024Photo,
    title: 'Memories of 2024 during Eid celebrations. First Eid at GAU',
    type: 'IMAGE',
    userId: 'admin',
    username: 'gauwsa_official',
    authorName: 'GAUWSA Admin',
    createdAtMs: now,
  },
  {
    id: 'seed_meeting_1',
    url: meetingPhoto1,
    title: 'GAUWSA DURING MONTHLY MEETINGS',
    type: 'IMAGE',
    userId: 'admin',
    username: 'gauwsa_official',
    authorName: 'GAUWSA Admin',
    createdAtMs: now - 60000 * 1,
  },
  {
    id: 'seed_meeting_2',
    url: meetingPhoto2,
    title: 'GAUWSA DURING MONTHLY MEETINGS',
    type: 'IMAGE',
    userId: 'admin',
    username: 'gauwsa_official',
    authorName: 'GAUWSA Admin',
    createdAtMs: now - 60000 * 2,
  },
  {
    id: 'seed_meeting_3',
    url: meetingPhoto3,
    title: 'GAUWSA DURING MONTHLY MEETINGS',
    type: 'IMAGE',
    userId: 'admin',
    username: 'gauwsa_official',
    authorName: 'GAUWSA Admin',
    createdAtMs: now - 60000 * 3,
  },
  {
    id: 'seed_meeting_4',
    url: meetingPhoto4,
    title: 'GAUWSA DURING MONTHLY MEETINGS',
    type: 'IMAGE',
    userId: 'admin',
    username: 'gauwsa_official',
    authorName: 'GAUWSA Admin',
    createdAtMs: now - 60000 * 4,
  },
  {
    id: 'seed_meeting_5',
    url: meetingPhoto5,
    title: 'GAUWSA DURING MONTHLY MEETINGS',
    type: 'IMAGE',
    userId: 'admin',
    username: 'gauwsa_official',
    authorName: 'GAUWSA Admin',
    createdAtMs: now - 60000 * 5,
  },
  {
    id: 'seed_meeting_6',
    url: meetingPhoto6,
    title: 'GAUWSA DURING MONTHLY MEETINGS',
    type: 'IMAGE',
    userId: 'admin',
    username: 'gauwsa_official',
    authorName: 'GAUWSA Admin',
    createdAtMs: now - 60000 * 6,
  },
  {
    id: 'seed_meeting_7',
    url: meetingPhoto7,
    title: 'GAUWSA DURING MONTHLY MEETINGS',
    type: 'IMAGE',
    userId: 'admin',
    username: 'gauwsa_official',
    authorName: 'GAUWSA Admin',
    createdAtMs: now - 60000 * 7,
  },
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
  bestChineseSpeakers: "Sa'ad, @Alwh.yzier & Dibaz — Our undisputed Mandarin icons!",
  bestMoment: 'During our unforgettable visit to Hayu — pure joy, laughter, and lifelong memories together!',
  worstMoment: 'When the Treasurer suddenly reminds everyone about monthly contributions!',
  mostChaotic: '',
  treasurersNightmare: '',
};
