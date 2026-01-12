import { useState } from 'react'

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-transparent px-4 sm:px-6 lg:px-8 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <div className="text-white text-2xl font-bold">Arvento</div>

        {/* Center Menu - Desktop */}
        <div className="hidden md:flex items-center gap-6 lg:gap-8">
          <div className="text-white flex items-center gap-1 cursor-pointer hover:text-orange-500 transition-colors">
            <span>Furniture</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
          <a href="#shop" className="text-white hover:text-orange-500 transition-colors">Shop</a>
          <a href="#about" className="text-white hover:text-orange-500 transition-colors">About Us</a>
          <a href="#contact" className="text-white hover:text-orange-500 transition-colors">Contact</a>
        </div>

        {/* Right Side: Cart and Mobile Menu Button */}
        <div className="flex items-center gap-4">
          {/* Shopping Cart */}
          <div className="relative cursor-pointer">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            <span className="absolute -top-2 -right-2 bg-orange-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
              0
            </span>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-white"
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden mt-4 bg-gray-900/95 rounded-lg p-4 backdrop-blur-sm">
          <div className="flex flex-col gap-4">
            <div className="text-white flex items-center gap-1 cursor-pointer hover:text-orange-500 transition-colors">
              <span>Furniture</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
            <a href="#shop" className="text-white hover:text-orange-500 transition-colors">Shop</a>
            <a href="#about" className="text-white hover:text-orange-500 transition-colors">About Us</a>
            <a href="#contact" className="text-white hover:text-orange-500 transition-colors">Contact</a>
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar
