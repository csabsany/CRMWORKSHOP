// Email template loaded from docs/welcome-email.md
const EMAIL_TEMPLATE = `Tárgy: Üdvözlünk a rendszerben!
Kedves [Név]!
Köszönjük, hogy csatlakoztál a [Cég neve] ügyfelei közé.
Üdvözlettel, A Csapat`;

// Replaces [Név] and [Cég neve] placeholders with actual values
function buildEmailBody(customerName, customerCompany) {
  return EMAIL_TEMPLATE
    .replace('[Név]', customerName || '[Név]')
    .replace('[Cég neve]', customerCompany || '[Cég neve]');
}

// Displays the welcome email template with substituted customer data
function EmailSender({ customerName, customerCompany }) {
  const emailBody = buildEmailBody(customerName, customerCompany);

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 flex flex-col gap-4">
      <h2 className="text-lg font-semibold text-gray-800">Üdvözlő e-mail előnézet</h2>

      <div className="flex flex-col gap-1 text-sm text-gray-500">
        <span>
          <span className="font-medium text-gray-700">Ügyfél: </span>
          {customerName || '—'}
        </span>
        <span>
          <span className="font-medium text-gray-700">Cég: </span>
          {customerCompany || '—'}
        </span>
      </div>

      <textarea
        readOnly
        value={emailBody}
        rows={6}
        className="w-full rounded-lg border border-gray-300 bg-gray-50 px-4 py-3 text-sm text-gray-700 resize-none outline-none focus:ring-2 focus:ring-blue-300 font-mono"
      />

      <button
        onClick={() => navigator.clipboard?.writeText(emailBody)}
        className="self-start px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors duration-150"
      >
        Másolás vágólapra
      </button>
    </div>
  );
}

export default EmailSender;
