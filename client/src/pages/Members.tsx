import { useState, useEffect, useContext } from 'react';
import toast from 'react-hot-toast';
import { AuthContext } from '../context/AuthContext';
import { getMembers, STORE_KEYS, subscribeStore, upsertMember, deleteMemberItem } from '../lib/staticStore';
import type { MemberItem } from '../data/staticData';

export default function Members() {
  const { user } = useContext(AuthContext)!;
  const [members, setMembers] = useState<MemberItem[]>(() => getMembers());

  const [showAddProfile, setShowAddProfile] = useState(false);
  const [editingMember, setEditingMember] = useState<MemberItem | null>(null);
  const [formData, setFormData] = useState({ name: '', regNo: '', phoneNo: '', course: '', role: 'Member' });

  useEffect(() => {
    const sync = () => setMembers(getMembers());
    sync();
    return subscribeStore(STORE_KEYS.members, sync);
  }, []);

  const myProfile = members.find((m) => m.userId === user?.id) || null;
  const isAdmin = user?.role === 'ADMIN';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    const name = (formData.name || '').trim().slice(0, 100);
    const regNo = formData.regNo.trim().slice(0, 50);
    const phoneNo = formData.phoneNo.trim().slice(0, 30);
    const course = formData.course.trim().slice(0, 100);

    if (regNo.length < 3 || phoneNo.length < 3 || course.length < 2) {
      toast.error('Please enter valid Reg No, Phone No, and Course.');
      return;
    }

    try {
      if (editingMember) {
        const finalName = isAdmin && name ? name : editingMember.name;
        upsertMember({
          id: editingMember.id,
          userId: editingMember.userId,
          name: finalName,
          regNo,
          phoneNo,
          course,
          role: isAdmin ? formData.role : editingMember.role,
          createdAtMs: editingMember.createdAtMs,
        });
        toast.success('Profile updated!');
      } else {
        upsertMember({
          id: user.id,
          userId: user.id,
          name: user.name.slice(0, 100),
          regNo,
          phoneNo,
          course,
          role: 'Member',
        });
        toast.success('Profile added to the list!');
      }

      setShowAddProfile(false);
      setEditingMember(null);
      setFormData({ name: '', regNo: '', phoneNo: '', course: '', role: 'Member' });
    } catch (error: unknown) {
      toast.error(error instanceof Error ? error.message : 'Action failed');
    }
  };

  const openEditModal = (member: MemberItem) => {
    setEditingMember(member);
    setFormData({
      name: member.name,
      regNo: member.regNo,
      phoneNo: member.phoneNo === 'Private' ? '' : member.phoneNo,
      course: member.course,
      role: member.role,
    });
  };

  const handleDelete = (member: MemberItem) => {
    if (!isAdmin) return;
    if (window.confirm(`Are you sure you want to completely delete ${member.name}?`)) {
      deleteMemberItem(member.id);
      toast.success('Member deleted.');
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Members Directory</h1>

        {!myProfile && (
          <button
            onClick={() => {
              setEditingMember(null);
              setFormData({ name: user?.name || '', regNo: '', phoneNo: '', course: '', role: 'Member' });
              setShowAddProfile(true);
            }}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition cursor-pointer"
          >
            + Add My Profile
          </button>
        )}
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200 text-gray-600 text-sm">
              <th className="p-4 font-semibold">S/NO</th>
              <th className="p-4 font-semibold">Full Name</th>
              <th className="p-4 font-semibold">Reg No</th>
              <th className="p-4 font-semibold">Phone No</th>
              <th className="p-4 font-semibold">Course</th>
              <th className="p-4 font-semibold">Role</th>
              <th className="p-4 font-semibold text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {members.length === 0 ? (
              <tr>
                <td colSpan={7} className="p-8 text-center text-gray-500">
                  No members found in the directory yet.
                </td>
              </tr>
            ) : (
              members.map((member, index) => {
                const isMe = member.userId === user?.id;
                const canEdit = isMe || isAdmin;

                return (
                  <tr key={member.id} className="hover:bg-gray-50 transition">
                    <td className="p-4 text-gray-600">{index + 1}</td>
                    <td className="p-4 font-medium text-gray-800">
                      {member.name} {isMe && <span className="text-xs text-blue-500 ml-1">(You)</span>}
                    </td>
                    <td className="p-4 text-gray-600">{member.regNo}</td>
                    <td className="p-4 text-gray-600">{member.phoneNo}</td>
                    <td className="p-4 text-gray-600">{member.course}</td>
                    <td className="p-4">
                      <span
                        className={`px-2 py-1 rounded text-xs font-medium ${
                          member.role === 'Chair-Person' || member.role === 'Chair-Lady'
                            ? 'bg-red-100 text-red-700'
                            : 'bg-gray-100 text-gray-700'
                        }`}
                      >
                        {member.role}
                      </span>
                    </td>
                    <td className="p-4 text-right space-x-2">
                      {canEdit && (
                        <button
                          onClick={() => openEditModal(member)}
                          className="text-blue-600 hover:text-blue-800 text-sm font-medium cursor-pointer"
                        >
                          Edit
                        </button>
                      )}
                      {isAdmin && (
                        <button
                          onClick={() => handleDelete(member)}
                          className="text-red-600 hover:text-red-800 text-sm font-medium cursor-pointer"
                        >
                          Delete
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {(showAddProfile || editingMember) && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md shadow-xl">
            <h2 className="text-xl font-bold mb-4">
              {editingMember ? 'Edit Member Details' : 'Add Your Profile'}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              {isAdmin && editingMember && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3 py-2 border rounded"
                    required
                  />
                </div>
              )}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Reg No</label>
                <input
                  type="text"
                  value={formData.regNo}
                  onChange={(e) => setFormData({ ...formData, regNo: e.target.value })}
                  className="w-full px-3 py-2 border rounded"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone No</label>
                <input
                  type="text"
                  value={formData.phoneNo}
                  onChange={(e) => setFormData({ ...formData, phoneNo: e.target.value })}
                  className="w-full px-3 py-2 border rounded"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Course</label>
                <input
                  type="text"
                  value={formData.course}
                  onChange={(e) => setFormData({ ...formData, course: e.target.value })}
                  className="w-full px-3 py-2 border rounded"
                  required
                />
              </div>

              {isAdmin && editingMember && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Role</label>
                  <select
                    value={formData.role}
                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                    className="w-full px-3 py-2 border rounded bg-white"
                  >
                    <option value="Member">Member</option>
                    <option value="Treasurer">Treasurer</option>
                    <option value="Secretary">Secretary</option>
                    <option value="Chair-Person">Chair Person</option>
                    <option value="Organizer">Organizer</option>
                    <option value="Chair-Lady">Chair Lady</option>
                  </select>
                </div>
              )}

              <div className="flex justify-end gap-3 mt-6">
                <button
                  type="button"
                  onClick={() => {
                    setShowAddProfile(false);
                    setEditingMember(null);
                  }}
                  className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded transition cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition cursor-pointer"
                >
                  {editingMember ? 'Save Changes' : 'Add to List'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}