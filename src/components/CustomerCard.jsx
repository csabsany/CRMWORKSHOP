// Badge color mapping based on customer status
const statusStyles = {
  'Aktív': 'bg-green-100 text-green-700',
  'Inaktív': 'bg-gray-100 text-gray-500',
};

// Single customer card component
function CustomerCard({ customer }) {
  const { name, company, email, status, last_contact } = customer;
  const badgeClass = statusStyles[status] ?? 'bg-yellow-100 text-yellow-700';

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-5 flex flex-col gap-3 hover:shadow-md transition-shadow duration-200">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-800">{name}</h2>
        <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${badgeClass}`}>
          {status}
        </span>
      </div>

      {company && (
        <p className="text-sm text-gray-500 flex items-center gap-1">
          <span className="font-medium text-gray-600">Cég:</span> {company}
        </p>
      )}

      {email && (
        <a
          href={`mailto:${email}`}
          className="text-sm text-blue-600 hover:underline break-all"
        >
          {email}
        </a>
      )}

      <p className="text-xs text-gray-400 mt-auto pt-2 border-t border-gray-100">
        Utolsó kapcsolat: {last_contact ?? '—'}
      </p>
    </div>
  );
}

export default CustomerCard;
