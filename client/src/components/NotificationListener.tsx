import { useEffect, useContext, useRef } from 'react';
import toast from 'react-hot-toast';
import { AuthContext } from '../context/AuthContext';
import { getNotifications, STORE_KEYS, subscribeStore } from '../lib/staticStore';

export default function NotificationListener() {
  const { user } = useContext(AuthContext)!;
  const seenIdsRef = useRef<Set<string>>(new Set(getNotifications().map((n) => n.id)));

  useEffect(() => {
    if (!user) return;

    return subscribeStore(STORE_KEYS.notifications, () => {
      const latest = getNotifications();
      for (const notif of latest) {
        if (!seenIdsRef.current.has(notif.id)) {
          seenIdsRef.current.add(notif.id);
          toast.custom(
            (t) => (
              <div
                className={`${t.visible ? 'animate-enter' : 'animate-leave'} max-w-md w-full bg-white shadow-lg rounded-lg pointer-events-auto flex ring-1 ring-black/5`}
              >
                <div className="flex-1 w-0 p-4">
                  <div className="flex items-start">
                    <div className="ml-3 flex-1">
                      <p className="text-sm font-medium text-gray-900">🔔 {notif.title}</p>
                      <p className="mt-1 text-sm text-gray-500">{notif.message}</p>
                    </div>
                  </div>
                </div>
              </div>
            ),
            { duration: 5000 },
          );
        }
      }
    });
  }, [user]);

  return null;
}