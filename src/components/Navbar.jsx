import * as React from "react"
import { Link, useLocation } from "react-router-dom"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

const Navbar = () => {
  const [isOpen, setIsOpen] = React.useState(false)
  const [scrolled, setScrolled] = React.useState(false)
  const location = useLocation()
  const navRef = React.useRef(null)

  const isActive = React.useCallback((path) => location.pathname === path, [location.pathname])
  const toggleMenu = React.useCallback(() => setIsOpen((prev) => !prev), [])
  const closeMenu = React.useCallback(() => setIsOpen(false), [])

  React.useEffect(() => {
    closeMenu()
  }, [location.pathname, closeMenu])

  React.useEffect(() => {
    const handleOutsideClick = (e) => {
      if (navRef.current && !navRef.current.contains(e.target) && isOpen) {
        closeMenu()
      }
    }
    if (isOpen) {
      document.addEventListener("mousedown", handleOutsideClick)
      return () => document.removeEventListener("mousedown", handleOutsideClick)
    }
  }, [isOpen, closeMenu])

  React.useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12)
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navLinks = React.useMemo(() => [
    { path: "/", label: "Home" },
    { path: "/farm-setup", label: "Farm Setup" },
    { path: "/exports", label: "Exports" },
    { path: "/connect", label: "Contact" },
    { path: "/get-app", label: "Get App" }
  ], [])

  const getLinkClass = React.useCallback((path) => {
    return (
      "text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded-sm " +
      (isActive(path) ? "text-primary font-semibold" : "text-foreground/70 hover:text-foreground")
    )
  }, [isActive])

  return (
    <nav
      ref={navRef}
      className={[
        "fixed top-0 left-0 right-0 z-50 transition-all duration-200",
        scrolled
          ? "bg-[#FAF8F3] border-b border-[#E4DFD3] shadow-[0_2px_8px_rgba(31,42,29,0.08)]"
          : "bg-[#FAF8F3]/80 backdrop-blur-md border-b border-transparent"
      ].join(" ")}
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-[72px]">
          <Link to="/" className="flex items-center py-2 shrink-0" aria-label="FarmV Home">
            <img
              src="/assets/Farmv-LOGO-DIPt5yaE.png"
              alt="FarmV"
              className="h-10 md:h-12 w-auto object-contain"
              loading="eager"
              decoding="async"
              width="80"
              height="48"
            />
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map(({ path, label }) => (
              <Link
                key={path}
                to={path}
                className={getLinkClass(path)}
                aria-current={isActive(path) ? "page" : undefined}
              >
                {label}
              </Link>
            ))}
            <Link to="/get-app">
              <Button
                size="sm"
                className="shrink-0 bg-[#2F5D34] hover:bg-[#244A29] text-white rounded-[6px] px-5 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2F5D34] focus-visible:ring-offset-2"
              >
                Get Early Access
              </Button>
            </Link>
          </div>

          {/* Mobile burger */}
          <button
            className="md:hidden p-2 -m-2 touch-manipulation focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded-md transition-colors"
            onClick={toggleMenu}
            onKeyDown={(e) => { if (e.key === "Escape" && isOpen) closeMenu() }}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            type="button"
          >
            {isOpen
              ? <X className="h-5 w-5 text-foreground" aria-hidden="true" />
              : <Menu className="h-5 w-5 text-foreground" aria-hidden="true" />
            }
          </button>
        </div>

        {/* Mobile menu */}
        {isOpen && (
          <div
            id="mobile-menu"
            className="md:hidden py-4 border-t border-[#E4DFD3] animate-fade-in"
          >
            <div className="flex flex-col gap-1" role="menu">
              {navLinks.map(({ path, label }) => (
                <Link
                  key={path}
                  to={path}
                  className={
                    "block px-3 py-2.5 rounded-md text-sm font-medium transition-colors " +
                    (isActive(path)
                      ? "text-primary bg-primary/5"
                      : "text-foreground/70 hover:text-foreground hover:bg-muted")
                  }
                  onClick={closeMenu}
                  role="menuitem"
                  aria-current={isActive(path) ? "page" : undefined}
                >
                  {label}
                </Link>
              ))}
              <Link to="/get-app" onClick={closeMenu} className="mt-2">
                <Button
                  size="sm"
                  className="w-full bg-[#2F5D34] hover:bg-[#244A29] text-white rounded-[6px] font-medium"
                  role="menuitem"
                >
                  Get Early Access
                </Button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

export { Navbar }
export default Navbar
