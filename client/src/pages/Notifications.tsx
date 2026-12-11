import { useState, useEffect, useContext } from 'react';
import toast from 'react-hot-toast';
import { AuthContext } from '../context/AuthContext';
import {
  addNotificationItem,
  getNotifications,
  STORE_KEYS,
  subscribeStore,
} from '../lib/staticStore';
import type { NotificationItem } from '../data/staticData';

export default function Notifications() {
  const { user } = useContext(AuthContext)!;
  const isAdmin = user?.role === 'ADMIN';

  const [notifications, setNotifications] = useState<NotificationItem[]>(() => getNotifications());
  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    return subscribeStore(STORE_KEYS.notifications, () => {
      setNotifications(getNotifications());
    });
  }, []);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    const trimmedTitle = title.trim().slice(0, 120);
    const trimmedMessage = message.trim().slice(0, 2000);
    if (!trimmedTitle || !trimmedMessage) return;

    addNotificationItem({
      title: trimmedTitle,
      message: trimmedMessage,
      createdBy: user.id,
    });
    setTitle('');
    setMessage('');
    toast.success('Notification sent!');
  };

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Notifications</h1>

      {isAdmin && (
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 mb-8">
          <h2 className="text-lg font-bold mb-4">Send a New Notification</h2>
          <form onSubmit={handleSend} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Urgent Meeting Tomorrow"
                className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Type the details here..."
                className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500 h-24 resize-none"
                required
              />
            </div>
            <button
              type="submit"
              className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition"
            >
              Send Notification
            </button>
          </form>
        </div>
      )}

      <div className="space-y-4">
        {notifications.length === 0 ? (
          <p className="text-gray-500">No notifications yet.</p>
        ) : (
          notifications.map((notif) => (
            <div
              key={notif.id}
              className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 border-l-4 border-l-blue-500"
            >
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-xl font-bold text-gray-800">{notif.title}</h3>
                <span className="text-sm text-gray-500">
                  {notif.createdAtMs ? new Date(notif.createdAtMs).toLocaleDateString() : 'Just now'}
                </span>
              </div>
              <p className="text-gray-700 whitespace-pre-wrap">{notif.message}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}