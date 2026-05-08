export default function GlobalLogin() {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-4">
      <div className="bg-white p-8 rounded-xl shadow-lg max-w-md w-full text-center">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">NuExis Login</h1>
        <p className="text-gray-600 mb-6">
          There is no global login for NuExis. To access your team&apos;s dashboard, please go to your specific team login URL.
        </p>
        <div className="bg-blue-50 text-blue-800 p-4 rounded-lg mb-6 text-sm text-left">
          <strong>Format:</strong> <code>/customer/&lt;team_slug&gt;/login</code>
          <br/>
          <strong>Example:</strong> <code>/customer/my-team/login</code>
        </div>
        <p className="text-sm text-gray-500 mb-4">
          Don&apos;t have an account? <a href="/signup" className="text-blue-600 hover:underline">Sign up here</a>.
        </p>
      </div>
    </div>
  );
}
