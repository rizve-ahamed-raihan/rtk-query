import { useState, useEffect } from 'react';
import {
  useAddUserMutation,
  useGetUsersQuery,
  useUpdateUserMutation,
  type User,
} from './usersApi';

interface Props {
  editingId: number | null;
  onSave: () => void;
}

export default function UserForm({ editingId, onSave }: Props) {
  const { data: users } = useGetUsersQuery();
  const [addUser, { isLoading: adding }] = useAddUserMutation();
  const [updateUser, { isLoading: updating }] = useUpdateUserMutation();

  const [form, setForm] = useState<Partial<User>>({ name: '', email: '' });

  useEffect(() => {
    if (editingId) {
      const user = users?.find((u) => u.id === editingId);
      if (user) setForm(user);
    } else {
      setForm({ name: '', email: '' });
    }
  }, [editingId, users]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId) await updateUser(form as User);
    else await addUser(form);
    onSave();
  };

  return (
    <div className="flex justify-center w-full bg-gray-50 py-6 px-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md bg-white rounded-2xl shadow-md p-6 space-y-5 transition-transform duration-300 hover:scale-[1.01]"
      >
        <h2 className="text-2xl font-semibold text-center text-gray-800">
          {editingId ? 'Edit User' : 'Add New User'}
        </h2>

        <div className="flex flex-col space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Name
            </label>
            <input
              type="text"
              placeholder="Enter full name"
              className="border border-gray-300 focus:border-indigo-500 focus:ring focus:ring-indigo-200 focus:ring-opacity-50 rounded-lg px-3 py-2 w-full transition"
              value={form.name || ''}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              placeholder="Enter email address"
              className="border border-gray-300 focus:border-indigo-500 focus:ring focus:ring-indigo-200 focus:ring-opacity-50 rounded-lg px-3 py-2 w-full transition"
              value={form.email || ''}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
            />
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={adding || updating}
            className={`px-5 py-2.5 rounded-lg text-white font-medium transition
              ${editingId ? 'bg-blue-600 hover:bg-blue-700' : 'bg-green-600 hover:bg-green-700'}
              ${adding || updating ? 'opacity-70 cursor-not-allowed' : ''}`}
          >
            {adding || updating
              ? 'Saving...'
              : editingId
              ? 'Update User'
              : 'Add User'}
          </button>
        </div>
      </form>
    </div>
  );
}
