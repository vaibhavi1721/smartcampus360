export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-lg">
        <h1 className="text-3xl font-bold text-center mb-6 text-black">
          SmartCampus360
        </h1>

        <div className="space-y-4">
          <input
            type="email"
            placeholder="Enter Email"
            className="w-full p-3 border border-gray-300 rounded-lg text-black placeholder:text-gray-500"
          />

          <input
            type="password"
            placeholder="Enter Password"
            className="w-full p-3 border border-gray-300 rounded-lg text-black placeholder:text-gray-500"
          />

          <button className="w-full bg-blue-600 text-white p-3 rounded-lg">
            Login
          </button>
        </div>
      </div>
    </div>
  );
}