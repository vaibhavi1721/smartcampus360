export default function StudentsPage() {
  return (
    <main className="min-h-screen bg-slate-100 p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-blue-700">
          Student Management
        </h1>

        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg">
          + Add Student
        </button>
      </div>

      <div className="bg-white rounded-xl shadow p-6">
        <h2 className="text-xl font-semibold mb-4">
          Students List
        </h2>

        <table className="w-full border">
          <thead>
            <tr className="bg-slate-200">
              <th className="p-3 border">Roll No</th>
              <th className="p-3 border">Name</th>
              <th className="p-3 border">Class</th>
              <th className="p-3 border">Status</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td className="p-3 border">101</td>
              <td className="p-3 border">Rahul Patil</td>
              <td className="p-3 border">10-A</td>
              <td className="p-3 border">Active</td>
            </tr>

            <tr>
              <td className="p-3 border">102</td>
              <td className="p-3 border">Priya Sharma</td>
              <td className="p-3 border">9-B</td>
              <td className="p-3 border">Active</td>
            </tr>
          </tbody>
        </table>
      </div>
    </main>
  );
}