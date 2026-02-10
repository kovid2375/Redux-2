import { Link, useLocation } from 'react-router-dom'

const Navbar = () => {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className='sticky top-0 z-50 flex justify-between items-center py-4 px-10 border-b border-(--glass-border) backdrop-blur-md bg-(--glass-bg)'>
      <Link to='/' className='font-bold text-2xl tracking-tight bg-linear-to-r from-blue-400 to-indigo-500 text-transparent bg-clip-text'>
        MediaSearch
      </Link>
      <div className='flex gap-6 items-center'>
        <Link
          className={`text-sm font-medium transition-colors duration-200 ${isActive('/') ? 'text-white' : 'text-gray-400 hover:text-white'}`}
          to='/'
        >
          Search
        </Link>
        <Link
          className={`text-sm font-medium transition-colors duration-200 ${isActive('/collection') ? 'text-white' : 'text-gray-400 hover:text-white'}`}
          to='/collection'
        >
          Collection
        </Link>
      </div>
    </nav>
  )
}

export default Navbar