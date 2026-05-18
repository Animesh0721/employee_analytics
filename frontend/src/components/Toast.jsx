export default function Toast({ message, type = 'success' }) {
  return (
    <div className={`fixed bottom-6 right-6 rounded-2xl border px-5 py-4 text-sm shadow-soft ${
      type === 'success'
        ? 'border-emerald-500 bg-emerald-500/10 text-emerald-200'
        : 'border-rose-500 bg-rose-500/10 text-rose-200'
    }`}>
      {message}
    </div>
  );
}
