import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import logo from '../../assets/logo.png';

export function Header() {
  const { itemCount } = useCart();

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-surface">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-6">
        <Link to="/" className="flex items-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-full text-white">
            <img src={logo} alt="Company Logo" width="150" height="50" />
          </span>
          <span className="font-display text-xl font-semibold tracking-tight text-espresso">
            Pastry Shop
          </span>
        </Link>

        <div className="flex items-center gap-4">
          <Link
            to="/admin/login"
            className="hidden text-sm text-espresso-muted transition-colors hover:text-caramel sm:inline"
          >
            Admin
          </Link>
          <Link
            to="/checkout"
            className="relative flex items-center gap-2 rounded-2xl bg-caramel px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-caramel-dark"
          >
            <span>Your order</span>
            {itemCount > 0 && (
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white text-xs font-bold text-caramel">
                {itemCount}
              </span>
            )}
          </Link>
        </div>
      </div>
    </header>
  );
}
