export default function Login() {
  return (
    <div className="min-h-screen flex bg-gray-50">
      
      {/* LEFT SIDE */}
      <div className="hidden lg:flex w-1/2 items-center justify-center bg-gradient-to-br from-purple-500 via-fuchsia-500 to-blue-500">
        <div className="bg-white/20 backdrop-blur-xl p-16 rounded-3xl shadow-2xl flex flex-col items-center">
          <div className="text-white text-7xl mb-6">📄</div>
          <h1 className="text-white text-3xl font-semibold mb-3">Welcome to MicroCRM</h1>
          <p className="text-white/80 text-center text-lg">
            Manage your clients, projects, and invoices all in one place
          </p>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="w-full lg:w-1/2 flex justify-center items-center">
        <div className="w-full max-w-md px-10">

          {/* Logo & heading */}
          <div className="flex items-center mb-8">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full flex justify-center items-center text-white text-xl font-bold">
              M
            </div>
            <span className="ml-3 text-2xl font-semibold text-gray-800">MicroCRM</span>
          </div>

          <h2 className="text-xl font-semibold text-gray-700 mb-6">
            Sign in to your account
          </h2>

          {/* Email */}
          <input
            type="email"
            placeholder="you@company.com"
            className="w-full px-4 py-3 mb-4 rounded-xl border border-gray-300 focus:ring-2 focus:ring-purple-500 outline-none"
          />

          {/* Password */}
          <input
            type="password"
            placeholder="••••••••"
            className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-purple-500 outline-none"
          />

          {/* Remember / Forgot */}
          <div className="flex justify-between items-center mt-3">
            <label className="flex items-center gap-2 text-gray-600">
              <input type="checkbox" className="w-4 h-4" />
              Remember me
            </label>
            <a href="#" className="text-purple-600 hover:underline">
              Forgot password?
            </a>
          </div>

          {/* Login Button */}
          <a href="/dashboard">
          <button className="w-full mt-6 bg-gradient-to-r from-purple-600 to-blue-600 text-white py-3 rounded-xl font-semibold shadow-lg hover:opacity-90 transition">
            Login
          </button>
          </a>

          {/* Divider */}
          <div className="flex items-center my-6">
            <div className="flex-grow h-[1px] bg-gray-300"></div>
            <span className="px-3 text-gray-500">Or continue with</span>
            <div className="flex-grow h-[1px] bg-gray-300"></div>
          </div>

          {/* Google button */}
          <button className="w-full flex items-center justify-center gap-3 border border-gray-300 py-3 rounded-xl hover:bg-gray-100 transition">
            <img src="/google-icon.png" alt="Google" className="w-5" />
            Login with Google
          </button>

          <p className="mt-6 text-center text-gray-600">
            Don’t have an account?{" "}
            <a className="text-purple-600 hover:underline" href="#">
              Create account
            </a>
          </p>
        </div>
      </div>

    </div>
  );
}
