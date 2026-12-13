import { useState, useEffect, useContext } from 'react';
import toast from 'react-hot-toast';
import { AuthContext } from '../context/AuthContext';
import {
  getAssociationProfile,
  saveAssociationProfile,
  STORE_KEYS,
  subscribeStore,
} from '../lib/staticStore';
import type { AssociationProfileData } from '../data/staticData';

function DisplayCard({
  title,
  value,
  colSpan = 1,
  icon,
  accentClass = 'from-blue-500 to-cyan-500',
}: {
  title: string;
  value: string | null;
  colSpan?: number;
  icon?: string;
  accentClass?: string;
}) {
  const hasValue = Boolean(value);

  return (
    <div
      className={`relative overflow-hidden bg-white p-6 rounded-xl shadow-sm border border-gray-100 transition duration-200 hover:shadow-md ${
        colSpan === 2 ? 'md:col-span-2' : ''
      }`}
    >
      {hasValue && (
        <div
          aria-hidden="true"
          className={`absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r ${accentClass}`}
        />
      )}
      <div className="flex items-center justify-between gap-2 mb-2">
        <h3 className="text-sm font-extrabold text-blue-500 drop-shadow-sm uppercase tracking-wide">
          {title}
        </h3>
        {hasValue && icon && (
          <span
            aria-hidden="true"
            className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-base shadow-xs shrink-0"
          >
            {icon}
          </span>
        )}
      </div>
      <p
        className={`text-lg leading-relaxed ${
          hasValue ? 'text-gray-800 font-semibold' : 'text-gray-400 italic'
        }`}
      >
        {value || 'Awaiting votes...'}
      </p>
    </div>
  );
}

export default function AssociationProfile() {
  const { user } = useContext(AuthContext)!;
  const isAdmin = user?.role === 'ADMIN';

  const [profile, setProfile] = useState<AssociationProfileData>(() => getAssociationProfile());
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState<AssociationProfileData>(() => getAssociationProfile());

  useEffect(() => {
    return subscribeStore(STORE_KEYS.profile, () => {
      const next = getAssociationProfile();
      setProfile(next);
      setFormData(next);
    });
  }, []);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const payload: AssociationProfileData = {
      realName: (formData.realName || '').slice(0, 200),
      nickname: (formData.nickname || '').slice(0, 200),
      firstBorn: (formData.firstBorn || '').slice(0, 200),
      lastBorn: (formData.lastBorn || '').slice(0, 200),
      mostHandsome: (formData.mostHandsome || '').slice(0, 200),
      mostBeautiful: (formData.mostBeautiful || '').slice(0, 200),
      sharpGirl: (formData.sharpGirl || '').slice(0, 200),
      sharpBoy: (formData.sharpBoy || '').slice(0, 200),
      lifeOfTheParty: (formData.lifeOfTheParty || '').slice(0, 200),
      theSponsor: (formData.theSponsor || '').slice(0, 200),
      bestChineseSpeakers: (formData.bestChineseSpeakers || '').slice(0, 200),
      mostChaotic: (formData.mostChaotic || '').slice(0, 200),
      treasurersNightmare: (formData.treasurersNightmare || '').slice(0, 200),
      bestMoment: (formData.bestMoment || '').slice(0, 2000),
      worstMoment: (formData.worstMoment || '').slice(0, 2000),
    };

    saveAssociationProfile(payload);
    setProfile(payload);
    setIsEditing(false);
    toast.success('Hall of Fame updated!');
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
          Association Hall of Fame
        </h1>
        {isAdmin && (
          <button
            onClick={() => setIsEditing(true)}
            className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition shadow-md"
          >
            Edit Profile
          </button>
        )}
      </div>

      <div className="space-y-10">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-4 border-b pb-2">Official Identity</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <DisplayCard
              title="Association Real Name"
              value={profile.realName || null}
              icon="🏛️"
              accentClass="from-blue-600 to-indigo-600"
            />
            <DisplayCard
              title="Association Nickname"
              value={profile.nickname || null}
              icon="🏷️"
            />
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-4 border-b pb-2">The Hall of Fame</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <DisplayCard title="First Born" value={profile.firstBorn || null} icon="👑" />
            <DisplayCard title="Last Born" value={profile.lastBorn || null} icon="🌟" />
            <DisplayCard title="Most Handsome" value={profile.mostHandsome || null} icon="✨" />
            <DisplayCard title="Most Beautiful" value={profile.mostBeautiful || null} icon="💐" />
            <DisplayCard title="Sharp Girl" value={profile.sharpGirl || null} icon="⚡" />
            <DisplayCard title="Sharp Boy" value={profile.sharpBoy || null} icon="⚡" />
            <DisplayCard title="Life of the Party" value={profile.lifeOfTheParty || null} icon="🎉" />
            <DisplayCard title="The Sponsor" value={profile.theSponsor || null} icon="🤝" />
            <DisplayCard
              title="Best Chinese Speakers"
              value={profile.bestChineseSpeakers || null}
              icon="🏮"
              accentClass="from-amber-500 via-orange-500 to-rose-500"
            />
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-4 border-b pb-2">The Archives</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <DisplayCard
              title="Best Moment"
              value={profile.bestMoment || null}
              colSpan={2}
              icon="🌟"
              accentClass="from-emerald-500 via-teal-500 to-cyan-500"
            />
            <DisplayCard
              title="Worst Moment"
              value={profile.worstMoment || null}
              colSpan={2}
              icon="💸"
              accentClass="from-rose-500 via-pink-500 to-amber-500"
            />
            <DisplayCard title="Most Chaotic" value={profile.mostChaotic || null} icon="🌪️" />
            <DisplayCard title="The Treasurer's Nightmare" value={profile.treasurersNightmare || null} icon="📒" />
          </div>
        </div>
      </div>

      {isEditing && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg w-full max-w-4xl shadow-xl max-h-[90vh] flex flex-col">
            <h2 className="text-2xl font-bold px-6 pt-6 pb-4 border-b shrink-0">Edit Hall of Fame</h2>
            <form onSubmit={handleSave} className="space-y-6 p-6 overflow-y-auto flex-1 min-h-0">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div><label className="block text-sm font-extrabold mb-1 text-blue-500 drop-shadow-sm">Real Name</label><input type="text" value={formData.realName || ''} onChange={(e) => setFormData({ ...formData, realName: e.target.value })} className="w-full px-3 py-2 border rounded" /></div>
                <div><label className="block text-sm font-extrabold mb-1 text-blue-500 drop-shadow-sm">Nickname</label><input type="text" value={formData.nickname || ''} onChange={(e) => setFormData({ ...formData, nickname: e.target.value })} className="w-full px-3 py-2 border rounded" /></div>
                <div><label className="block text-sm font-extrabold mb-1 text-blue-500 drop-shadow-sm">First Born</label><input type="text" value={formData.firstBorn || ''} onChange={(e) => setFormData({ ...formData, firstBorn: e.target.value })} className="w-full px-3 py-2 border rounded" /></div>
                <div><label className="block text-sm font-extrabold mb-1 text-blue-500 drop-shadow-sm">Last Born</label><input type="text" value={formData.lastBorn || ''} onChange={(e) => setFormData({ ...formData, lastBorn: e.target.value })} className="w-full px-3 py-2 border rounded" /></div>
                <div><label className="block text-sm font-extrabold mb-1 text-blue-500 drop-shadow-sm">Most Handsome</label><input type="text" value={formData.mostHandsome || ''} onChange={(e) => setFormData({ ...formData, mostHandsome: e.target.value })} className="w-full px-3 py-2 border rounded" /></div>
                <div><label className="block text-sm font-extrabold mb-1 text-blue-500 drop-shadow-sm">Most Beautiful</label><input type="text" value={formData.mostBeautiful || ''} onChange={(e) => setFormData({ ...formData, mostBeautiful: e.target.value })} className="w-full px-3 py-2 border rounded" /></div>
                <div><label className="block text-sm font-extrabold mb-1 text-blue-500 drop-shadow-sm">Sharp Girl</label><input type="text" value={formData.sharpGirl || ''} onChange={(e) => setFormData({ ...formData, sharpGirl: e.target.value })} className="w-full px-3 py-2 border rounded" /></div>
                <div><label className="block text-sm font-extrabold mb-1 text-blue-500 drop-shadow-sm">Sharp Boy</label><input type="text" value={formData.sharpBoy || ''} onChange={(e) => setFormData({ ...formData, sharpBoy: e.target.value })} className="w-full px-3 py-2 border rounded" /></div>
                <div><label className="block text-sm font-extrabold mb-1 text-blue-500 drop-shadow-sm">Life of the Party</label><input type="text" value={formData.lifeOfTheParty || ''} onChange={(e) => setFormData({ ...formData, lifeOfTheParty: e.target.value })} className="w-full px-3 py-2 border rounded" /></div>
                <div><label className="block text-sm font-extrabold mb-1 text-blue-500 drop-shadow-sm">The Sponsor</label><input type="text" value={formData.theSponsor || ''} onChange={(e) => setFormData({ ...formData, theSponsor: e.target.value })} className="w-full px-3 py-2 border rounded" /></div>
                <div><label className="block text-sm font-extrabold mb-1 text-blue-500 drop-shadow-sm">Best Chinese Speakers</label><input type="text" value={formData.bestChineseSpeakers || ''} onChange={(e) => setFormData({ ...formData, bestChineseSpeakers: e.target.value })} className="w-full px-3 py-2 border rounded" /></div>
                <div><label className="block text-sm font-extrabold mb-1 text-blue-500 drop-shadow-sm">Most Chaotic</label><input type="text" value={formData.mostChaotic || ''} onChange={(e) => setFormData({ ...formData, mostChaotic: e.target.value })} className="w-full px-3 py-2 border rounded" /></div>
                <div><label className="block text-sm font-extrabold mb-1 text-blue-500 drop-shadow-sm">Treasurer&apos;s Nightmare</label><input type="text" value={formData.treasurersNightmare || ''} onChange={(e) => setFormData({ ...formData, treasurersNightmare: e.target.value })} className="w-full px-3 py-2 border rounded" /></div>
              </div>

              <div>
                <label className="block text-sm font-extrabold mb-1 text-blue-500 drop-shadow-sm">Best Moment</label>
                <textarea value={formData.bestMoment || ''} onChange={(e) => setFormData({ ...formData, bestMoment: e.target.value })} className="w-full px-3 py-2 border rounded h-24 resize-none" />
              </div>
              <div>
                <label className="block text-sm font-extrabold mb-1 text-blue-500 drop-shadow-sm">Worst Moment</label>
                <textarea value={formData.worstMoment || ''} onChange={(e) => setFormData({ ...formData, worstMoment: e.target.value })} className="w-full px-3 py-2 border rounded h-24 resize-none" />
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t">
                <button type="button" onClick={() => setIsEditing(false)} className="px-6 py-2 text-gray-600 hover:bg-gray-100 rounded transition">Cancel</button>
                <button type="submit" className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition">Save Hall of Fame</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}