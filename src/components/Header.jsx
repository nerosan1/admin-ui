export default function Header() {
  return (
    <header className="h-14 bg-white shadow flex items-center justify-between px-6">
      <span className="font-semibold">Admin Dashboard</span>

      <button
        className="text-sm text-red-500"
        onClick={() => {
          localStorage.removeItem("token");
          window.location.reload();
        }}
      >
        Logout
      </button>
    </header>
  );
}
