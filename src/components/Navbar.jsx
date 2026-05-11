// Top navigation bar component
function Navbar({ onNavigate }) {
  return (
    <nav className="bg-blue-700 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <span className="text-xl font-bold tracking-wide">CRM Rendszer</span>
        <ul className="flex gap-6">
          <li>
            <button
              onClick={() => onNavigate('customers')}
              className="hover:text-blue-200 transition-colors duration-200 font-medium"
            >
              Ügyfelek
            </button>
          </li>
          <li>
            <button
              onClick={() => onNavigate('login')}
              className="hover:text-blue-200 transition-colors duration-200 font-medium"
            >
              Bejelentkezés
            </button>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
