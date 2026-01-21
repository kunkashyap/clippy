export default function Donate() {
  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <h2 className="text-3xl font-bold text-center text-blue-600 mb-6">
        Make a Transparent Donation 💙
      </h2>

      <div className="max-w-lg mx-auto bg-white shadow-lg rounded-2xl p-6">
        <label className="block mb-2 text-gray-700 font-medium">
          Project / NGO Name:
        </label>
        <input
          type="text"
          placeholder="Enter project name"
          className="w-full border border-gray-300 rounded-lg p-2 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        <label className="block mb-2 text-gray-700 font-medium">
          Donation Amount (in MATIC):
        </label>
        <input
          type="number"
          placeholder="Enter amount"
          className="w-full border border-gray-300 rounded-lg p-2 mb-6 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">
          Connect Wallet 💰
        </button>
      </div>
    </div>
  );
}
