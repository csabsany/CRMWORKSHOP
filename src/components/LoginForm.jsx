import { useState } from 'react';

// Simple email format validation
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function LoginForm({ onSuccess }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailError, setEmailError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  // Validate email on blur
  function handleEmailBlur() {
    if (email && !EMAIL_REGEX.test(email)) {
      setEmailError('Érvénytelen e-mail cím formátum.');
    } else {
      setEmailError('');
    }
  }

  function handleSubmit(e) {
    e.preventDefault();

    // Validate before submit
    if (!EMAIL_REGEX.test(email)) {
      setEmailError('Érvénytelen e-mail cím formátum.');
      return;
    }

    setEmailError('');
    setSubmitted(true);
    // NOTE: password is intentionally never logged
    if (onSuccess) onSuccess();
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center px-4">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-lg p-8">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-2xl font-bold text-gray-800">CRM Rendszer</h1>
          <p className="text-gray-500 text-sm mt-1">Jelentkezzen be a fiókjába</p>
        </div>

        {submitted ? (
          <div className="text-center text-green-600 font-medium py-4">
            Sikeres bejelentkezés!
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
            {/* Email field */}
            <div className="flex flex-col gap-1">
              <label htmlFor="email" className="text-sm font-medium text-gray-700">
                E-mail cím
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onBlur={handleEmailBlur}
                placeholder="pelda@email.hu"
                required
                className={`w-full px-4 py-2.5 rounded-lg border text-sm outline-none transition-colors duration-150 focus:ring-2 focus:ring-blue-400 ${
                  emailError
                    ? 'border-red-400 bg-red-50 focus:ring-red-300'
                    : 'border-gray-300 bg-white'
                }`}
              />
              {emailError && (
                <p className="text-red-500 text-xs mt-0.5">{emailError}</p>
              )}
            </div>

            {/* Password field */}
            <div className="flex flex-col gap-1">
              <label htmlFor="password" className="text-sm font-medium text-gray-700">
                Jelszó
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                className="w-full px-4 py-2.5 rounded-lg border border-gray-300 bg-white text-sm outline-none transition-colors duration-150 focus:ring-2 focus:ring-blue-400"
              />
            </div>

            {/* Submit button */}
            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-semibold py-2.5 rounded-lg transition-colors duration-150 mt-2 shadow-sm"
            >
              Bejelentkezés
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export default LoginForm;
