import { useState } from 'react';
import CustomerCard from './CustomerCard';

// Sample data matching the SQLite customers table structure
const sampleCustomers = [
  { id: 4, name: 'Tóth Bence', company: 'Logisys Kft.', email: 'bence@logisys.hu', status: 'Aktív', last_contact: '2023-11-10' },
  { id: 3, name: 'Szabó Péter', company: 'Kreatív Studio', email: 'peter@kreativ.hu', status: 'Aktív', last_contact: '2023-11-01' },
  { id: 1, name: 'Kovács János', company: 'TechNova Kft.', email: 'janos@technova.hu', status: 'Aktív', last_contact: '2023-10-15' },
  { id: 2, name: 'Nagy Anna', company: 'BuildSmart Zrt.', email: 'anna@buildsmart.hu', status: 'Inaktív', last_contact: '2023-08-20' },
  { id: 5, name: 'Kiss Kitti', company: 'Marketing Pro', email: 'kitti@marketingpro.hu', status: 'Inaktív', last_contact: '2023-05-12' },
];

// Customer list with filter controls
function CustomerList() {
  const [filter, setFilter] = useState('Mind');

  const filteredCustomers = filter === 'Mind'
    ? sampleCustomers
    : sampleCustomers.filter((c) => c.status === filter);

  return (
    <section>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Ügyfelek</h2>
        <div className="flex gap-2">
          {['Mind', 'Aktív', 'Inaktív'].map((option) => (
            <button
              key={option}
              onClick={() => setFilter(option)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors duration-150 ${
                filter === option
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-600 border border-gray-300 hover:bg-gray-50'
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      {filteredCustomers.length === 0 ? (
        <p className="text-gray-500 text-sm">Nincs megjeleníthető ügyfél.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredCustomers.map((customer) => (
            <CustomerCard key={customer.id} customer={customer} />
          ))}
        </div>
      )}
    </section>
  );
}

export default CustomerList;
