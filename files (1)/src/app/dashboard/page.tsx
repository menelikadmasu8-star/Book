export default function DashboardHome() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>
      {/* Stat cards and category grid go here */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {/* Example StatCard */}
        <div className="bg-white rounded-lg shadow p-4 flex flex-col items-center">
          <span className="text-4xl font-bold text-primary">0</span>
          <span className="text-gray-500">Total Books</span>
        </div>
        <div className="bg-white rounded-lg shadow p-4 flex flex-col items-center">
          <span className="text-4xl font-bold text-primary">0</span>
          <span className="text-gray-500">Recently Added</span>
        </div>
        <div className="bg-white rounded-lg shadow p-4 flex flex-col items-center">
          <span className="text-4xl font-bold text-primary">0</span>
          <span className="text-gray-500">Total Categories</span>
        </div>
        <div className="bg-white rounded-lg shadow p-4 flex flex-col items-center">
          <span className="text-4xl font-bold text-primary">{new Date().getFullYear()}</span>
          <span className="text-gray-500">Current Year</span>
        </div>
      </div>
      <div>
        {/* Book category cards grid placeholder */}
      </div>
    </div>
  );
}