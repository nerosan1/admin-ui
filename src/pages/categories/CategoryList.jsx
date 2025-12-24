import { useEffect, useState } from "react";
import { categoryApi } from "../../api/categoryApi";

export default function CategoryList() {
  const [form, setForm] = useState({
    id: "",
    name: "",
    slug: "",
    imageUrl: ""
  });

  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);

  /* ===== FETCH CATEGORIES ===== */
  const fetchCategories = async () => {
    try {
      setLoading(true);
      const res = await categoryApi.getAll();
      setCategories(res.data.data); // ⚠️ đúng theo response backend
    } catch (e) {
      alert("❌ Không load được categories",e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  /* ===== CREATE / UPDATE ===== */
  const submit = async () => {
    try {
      if (form.id) {
        await categoryApi.update(form.id, form);
        alert("✅ Category updated");
      } else {
        await categoryApi.create(form);
        alert("✅ Category created");
      }

      setForm({ id: "", name: "", slug: "", imageUrl: "" });
      fetchCategories();
    } catch (e) {
      alert("❌ Action failed",e);
    }
  };

  /* ===== DELETE ===== */
  const remove = async (id) => {
    if (!confirm("Xóa category này?")) return;

    try {
      await categoryApi.remove(id);
      alert("🗑️ Category deleted");
      fetchCategories();
    } catch (e) {
      alert("❌ Delete failed",e);
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Category Management</h1>

      {/* ===== FORM ===== */}
      <div className="bg-white p-6 rounded shadow grid grid-cols-4 gap-4">
        <input
          placeholder="Category ID (để trống khi tạo)"
          className="border p-2 rounded col-span-2"
          value={form.id}
          disabled
        />

        <input
          placeholder="Name"
          className="border p-2 rounded"
          value={form.name}
          onChange={e => setForm({ ...form, name: e.target.value })}
        />

        <input
          placeholder="Slug"
          className="border p-2 rounded"
          value={form.slug}
          onChange={e => setForm({ ...form, slug: e.target.value })}
        />

        <input
          placeholder="Image URL"
          className="border p-2 rounded col-span-3"
          value={form.imageUrl}
          onChange={e => setForm({ ...form, imageUrl: e.target.value })}
        />

        <button
          onClick={submit}
          className="bg-blue-600 text-white rounded col-span-1"
        >
          {form.id ? "Update" : "Create"}
        </button>
      </div>

      {/* ===== TABLE ===== */}
      <div className="bg-white rounded shadow overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 text-left">Image</th>
              <th className="p-3 text-left">Name</th>
              <th className="p-3 text-left">Slug</th>
              <th className="p-3 text-left">ID</th>
              <th className="p-3 text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            {loading && (
              <tr>
                <td colSpan="5" className="p-4 text-center">
                  Loading...
                </td>
              </tr>
            )}

            {!loading && categories.map(c => (
              <tr key={c.id} className="border-t">
                <td className="p-3">
                  <img
                    src={c.imageUrl}
                    alt={c.name}
                    className="w-14 h-14 object-cover rounded"
                  />
                </td>

                <td className="p-3 font-medium">{c.name}</td>
                <td className="p-3 text-gray-600">{c.slug}</td>
                <td className="p-3 text-xs text-gray-400">{c.id}</td>

                <td className="p-3 text-center space-x-2">
                  <button
                    className="px-3 py-1 bg-yellow-500 text-white rounded"
                    onClick={() => setForm(c)}
                  >
                    Edit
                  </button>

                  <button
                    className="px-3 py-1 bg-red-600 text-white rounded"
                    onClick={() => remove(c.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}

            {!loading && categories.length === 0 && (
              <tr>
                <td colSpan="5" className="p-4 text-center text-gray-500">
                  No categories
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
