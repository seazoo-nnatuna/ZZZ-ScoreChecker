// app/components/UidForm.tsx
"use client";

// 親コンポーネントから受け取るデータの型定義
interface UidFormProps {
  uid: string;
  setUid: (value: string) => void;
  fetchData: () => Promise<void>;
  loading: boolean;
}

export default function UidForm({ uid, setUid, fetchData, loading }: UidFormProps) {
  return (
    <div className="flex gap-2 mb-6 w-full max-w-md">
      <input
        type="text"
        placeholder="UIDを入力"
        className="flex-1 bg-zinc-800 border border-zinc-700 text-white px-4 py-2 rounded-lg outline-none focus:border-yellow-400 text-sm"
        value={uid}
        onChange={(e) => setUid(e.target.value)}
      />
      <button
        onClick={fetchData}
        disabled={loading}
        className="bg-yellow-400 text-black font-bold px-5 py-2 rounded-lg hover:bg-yellow-500 disabled:opacity-50 text-sm"
      >
        {loading ? "読込中..." : "データ取得"}
      </button>
    </div>
  );
}