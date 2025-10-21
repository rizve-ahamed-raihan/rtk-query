// import { useState } from "react";
import UserList from "./features/users/UserList";
import UserForm from "./features/users/UserForm";
import AppLayout from "./layouts/AppLayout";
import { useState } from "react";

export default function App() {
  const [editingId, setEditingId] = useState<number | null>(null);

  return (
    <AppLayout>
      <div
        className="
          flex flex-col md:flex-row 
          items-center md:items-start 
          justify-center 
          gap-8 
          w-full min-h-[80vh] 
          px-4 py-10 
        "
      >
        {/* ✅ Form Section */}
        <div className="w-full md:w-1/2 max-w-md">
          <UserForm editingId={editingId} onSave={() => setEditingId(null)} />
        </div>

        {/* ✅ List Section */}
        <div className="w-full md:w-1/2 max-w-md">
          <UserList onEdit={setEditingId} />
        </div>
      </div>
    </AppLayout>
  );
}
