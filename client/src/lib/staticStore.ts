import {
  DATA_VERSION,
  INITIAL_ASSOCIATION_PROFILE,
  INITIAL_MEDIA,
  INITIAL_MEMBERS,
  INITIAL_MESSAGES,
  INITIAL_NOTIFICATIONS,
  type AssociationProfileData,
  type MediaItem,
  type MemberItem,
  type MessageItem,
  type NotificationItem,
} from '../data/staticData';

const KEYS = {
  version: 'gauwsa_static_data_version',
  members: 'gauwsa_static_members_v1',
  deletedMembers: 'gauwsa_static_deleted_members_v1',
  media: 'gauwsa_static_media_v1',
  deletedMedia: 'gauwsa_static_deleted_media_v1',
  messages: 'gauwsa_static_messages_v1',
  deletedMessages: 'gauwsa_static_deleted_messages_v1',
  notifications: 'gauwsa_static_notifications_v1',
  profile: 'gauwsa_static_profile_v1',
} as const;

export const STORE_UPDATE_EVENT = 'gauwsa:store-update';

const channel =
  typeof window !== 'undefined' && typeof BroadcastChannel !== 'undefined'
    ? new BroadcastChannel('gauwsa_static_sync')
    : null;

function stripSeedEntries(storageKey: string) {
  const raw = window.localStorage.getItem(storageKey);
  if (!raw) return;
  try {
    const parsed = JSON.parse(raw) as Array<{ id?: string }>;
    if (Array.isArray(parsed)) {
      const customOnly = parsed.filter((item) => !item?.id?.startsWith('seed_'));
      window.localStorage.setItem(storageKey, JSON.stringify(customOnly));
    }
  } catch {
    window.localStorage.removeItem(storageKey);
  }
}

function ensureLatestSeedVersion() {
  if (typeof window === 'undefined') return;
  try {
    const savedVersion = window.localStorage.getItem(KEYS.version);
    if (savedVersion !== DATA_VERSION) {
      stripSeedEntries(KEYS.members);
      stripSeedEntries(KEYS.media);
      stripSeedEntries(KEYS.messages);
      stripSeedEntries(KEYS.notifications);
      window.localStorage.removeItem(KEYS.deletedMembers);
      window.localStorage.removeItem(KEYS.deletedMedia);
      window.localStorage.removeItem(KEYS.deletedMessages);
      window.localStorage.removeItem(KEYS.profile);
      window.localStorage.setItem(KEYS.version, DATA_VERSION);
    }
  } catch {
    // Ignore storage errors
  }
}

ensureLatestSeedVersion();

function notifyListeners(key: string) {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent(STORE_UPDATE_EVENT, { detail: { key } }));
  try {
    channel?.postMessage({ key });
  } catch {
    // Ignore channel errors
  }
}

export function subscribeStore(key: string, callback: () => void): () => void {
  if (typeof window === 'undefined') return () => {};

  const onCustom = (e: Event) => {
    const custom = e as CustomEvent<{ key?: string }>;
    if (!custom.detail?.key || custom.detail.key === key) {
      callback();
    }
  };

  const onStorage = (e: StorageEvent) => {
    if (!e.key || e.key === key) {
      callback();
    }
  };

  const onBroadcast = (e: MessageEvent<{ key?: string }>) => {
    if (!e.data?.key || e.data.key === key) {
      callback();
    }
  };

  window.addEventListener(STORE_UPDATE_EVENT, onCustom);
  window.addEventListener('storage', onStorage);
  channel?.addEventListener('message', onBroadcast);

  return () => {
    window.removeEventListener(STORE_UPDATE_EVENT, onCustom);
    window.removeEventListener('storage', onStorage);
    channel?.removeEventListener('message', onBroadcast);
  };
}

function readJson<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, value: T) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    throw new Error('Browser storage is full.');
  }
  notifyListeners(key);
}

export function createId(prefix: string): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `${prefix}_${crypto.randomUUID().replace(/-/g, '').slice(0, 16)}`;
  }
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}

function mergeWithSeeds<T extends { id: string }>(
  seeds: T[],
  localItems: T[],
  deletedIds: string[] = [],
): T[] {
  const deletedSet = new Set(deletedIds);
  const localById = new Map(localItems.map((item) => [item.id, item]));
  const seedIds = new Set(seeds.map((s) => s.id));

  const mergedSeeds = seeds
    .filter((s) => !deletedSet.has(s.id))
    .map((s) => {
      const override = localById.get(s.id);
      return override ? { ...s, ...override } : s;
    });

  const customItems = localItems.filter((item) => !seedIds.has(item.id) && !deletedSet.has(item.id));
  return [...mergedSeeds, ...customItems];
}

// Members
export function getMembers(): MemberItem[] {
  ensureLatestSeedVersion();
  const localItems = readJson<MemberItem[]>(KEYS.members, []);
  const deletedIds = readJson<string[]>(KEYS.deletedMembers, []);
  return mergeWithSeeds(INITIAL_MEMBERS, localItems, deletedIds).sort((a, b) =>
    a.role.localeCompare(b.role),
  );
}

export function getMembersCount(): number {
  ensureLatestSeedVersion();
  const localItems = readJson<MemberItem[]>(KEYS.members, []);
  const deletedIds = readJson<string[]>(KEYS.deletedMembers, []);
  return mergeWithSeeds(INITIAL_MEMBERS, localItems, deletedIds).length;
}

export function upsertMember(member: Omit<MemberItem, 'createdAtMs'> & { createdAtMs?: number }) {
  const current = readJson<MemberItem[]>(KEYS.members, []);
  const index = current.findIndex((m) => m.id === member.id);
  const next: MemberItem = {
    ...member,
    createdAtMs: index >= 0 ? current[index].createdAtMs : member.createdAtMs ?? Date.now(),
  };
  const updated = index >= 0 ? current.map((m, i) => (i === index ? next : m)) : [...current, next];
  writeJson(KEYS.members, updated);
}

export function deleteMemberItem(id: string) {
  const current = readJson<MemberItem[]>(KEYS.members, []);
  const nextLocal = current.filter((m) => m.id !== id);
  const deletedIds = readJson<string[]>(KEYS.deletedMembers, []);
  if (INITIAL_MEMBERS.some((s) => s.id === id) && !deletedIds.includes(id)) {
    writeJson(KEYS.deletedMembers, [...deletedIds, id]);
  }
  writeJson(KEYS.members, nextLocal);
}

// Gallery Media
export function getMedia(): MediaItem[] {
  ensureLatestSeedVersion();
  const localItems = readJson<MediaItem[]>(KEYS.media, []);
  const deletedIds = readJson<string[]>(KEYS.deletedMedia, []);
  return mergeWithSeeds(INITIAL_MEDIA, localItems, deletedIds).sort(
    (a, b) => b.createdAtMs - a.createdAtMs,
  );
}

export function addMediaItem(item: Omit<MediaItem, 'id' | 'createdAtMs'>): MediaItem {
  const current = readJson<MediaItem[]>(KEYS.media, []);
  const created: MediaItem = {
    ...item,
    id: createId('media'),
    createdAtMs: Date.now(),
  };
  writeJson(KEYS.media, [created, ...current]);
  return created;
}

export function deleteMediaItem(id: string) {
  const current = readJson<MediaItem[]>(KEYS.media, []);
  const nextLocal = current.filter((m) => m.id !== id);
  const deletedIds = readJson<string[]>(KEYS.deletedMedia, []);
  if (INITIAL_MEDIA.some((s) => s.id === id) && !deletedIds.includes(id)) {
    writeJson(KEYS.deletedMedia, [...deletedIds, id]);
  }
  writeJson(KEYS.media, nextLocal);
}

// Messages
export function getMessages(): MessageItem[] {
  ensureLatestSeedVersion();
  const localItems = readJson<MessageItem[]>(KEYS.messages, []);
  const deletedIds = readJson<string[]>(KEYS.deletedMessages, []);
  return mergeWithSeeds(INITIAL_MESSAGES, localItems, deletedIds).sort(
    (a, b) => a.createdAtMs - b.createdAtMs,
  );
}

export function addMessageItem(item: Omit<MessageItem, 'id' | 'createdAtMs'>): MessageItem {
  const current = readJson<MessageItem[]>(KEYS.messages, []);
  const created: MessageItem = {
    ...item,
    id: createId('msg'),
    createdAtMs: Date.now(),
  };
  writeJson(KEYS.messages, [...current.slice(-199), created]);
  return created;
}

export function deleteMessageItem(id: string) {
  const current = readJson<MessageItem[]>(KEYS.messages, []);
  const deletedIds = readJson<string[]>(KEYS.deletedMessages, []);
  if (INITIAL_MESSAGES.some((s) => s.id === id) && !deletedIds.includes(id)) {
    writeJson(KEYS.deletedMessages, [...deletedIds, id]);
  }
  writeJson(
    KEYS.messages,
    current.filter((m) => m.id !== id),
  );
}

// Notifications
export function getNotifications(): NotificationItem[] {
  ensureLatestSeedVersion();
  const localItems = readJson<NotificationItem[]>(KEYS.notifications, []);
  return mergeWithSeeds(INITIAL_NOTIFICATIONS, localItems).sort(
    (a, b) => b.createdAtMs - a.createdAtMs,
  );
}

export function addNotificationItem(
  item: Omit<NotificationItem, 'id' | 'createdAtMs'>,
): NotificationItem {
  const current = readJson<NotificationItem[]>(KEYS.notifications, []);
  const created: NotificationItem = {
    ...item,
    id: createId('notif'),
    createdAtMs: Date.now(),
  };
  writeJson(KEYS.notifications, [created, ...current]);
  return created;
}

// Association Profile
export function getAssociationProfile(): AssociationProfileData {
  ensureLatestSeedVersion();
  return readJson<AssociationProfileData>(KEYS.profile, INITIAL_ASSOCIATION_PROFILE);
}

export function saveAssociationProfile(profile: AssociationProfileData) {
  writeJson(KEYS.profile, profile);
}

export const STORE_KEYS = KEYS;
