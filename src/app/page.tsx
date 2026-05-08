export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-8">
      <div className="max-w-4xl text-center">
        <h1 className="text-6xl font-bold text-blue-900 mb-6">NuExis</h1>
        <p className="text-2xl text-gray-700 mb-8">
          The ultimate digital signage and content management system.
        </p>
        <p className="text-lg text-gray-600 mb-12">
          Manage your displays, upload assets, create playlists, and schedule content across your entire organization with ease. NuExis provides a multi-tenant platform tailored for teams.
        </p>
        <div className="flex gap-4 justify-center">
          <a
            href="/signup"
            className="px-8 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            Get Started
          </a>
          <a
            href="/login"
            className="px-8 py-3 bg-white text-blue-600 border border-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition"
          >
            Sign In
          </a>
        </div>
      </div>
    </div>
  );
}
