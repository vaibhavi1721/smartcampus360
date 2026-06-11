export default function AddStudentPage() {
  return (
    <main className="min-h-screen bg-slate-100 p-6">
      <div className="bg-white p-6 rounded-xl shadow max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-6 text-blue-700">
          Add New Student
        </h1>

        <div className="grid md:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Student Name"
            className="border p-3 rounded-lg text-black"
          />

          <input
            type="text"
            placeholder="Roll Number"
            className="border p-3 rounded-lg text-black"
          />

          <input
            type="text"
            placeholder="Class"
            className="border p-3 rounded-lg text-black"
          />

          <input
            type="text"
            placeholder="Division"
            className="border p-3 rounded-lg text-black"
          />

          <input
            type="text"
            placeholder="Mobile Number"
            className="border p-3 rounded-lg text-black"
          />

          <input
            type="email"
            placeholder="Email Address"
            className="border p-3 rounded-lg text-black"
          />
        </div>

        <button className="mt-6 bg-blue-600 text-white px-6 py-3 rounded-lg">
          Save Student
        </button>
      </div>
    </main>
  );
}