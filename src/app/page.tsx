// src/app/page.tsx

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-900 text-white">
      <div className="text-center px-6">
        <h1 className="text-5xl font-extrabold mb-6">
          Welcome to Olive Finance NFT Frontend
        </h1>
        <p className="text-lg text-gray-400 mb-8">
          Next.js + TypeScript + Tailwind is set up and ready for Solana 🚀
        </p>
        <button className="px-8 py-3 rounded-2xl bg-purple-600 hover:bg-purple-700 transition font-semibold shadow-lg">
          Connect Wallet
        </button>
      </div>
    </main>
  )
}
