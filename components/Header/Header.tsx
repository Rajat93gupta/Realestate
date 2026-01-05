import Link from "next/link"

const Header = () => {
  return (
    <div className="border-b  border-border bg-background">
      <div className="container mx-auto  flex h-16 w-full items-center justify-between px-4">
        
        {/* Logo */}
        <div className="text-lg font-semibold text-foreground">
          logo
        </div>

        {/* Navigation */}
        <nav className="flex items-center gap-6 text-muted-foreground">
          <Link href="#" className="hover:text-foreground transition-colors">
            Home
          </Link>
          <Link href="#" className="hover:text-foreground transition-colors">
            About
          </Link>
          <Link href="#" className="hover:text-foreground transition-colors">
            Services
          </Link>
        </nav>

        {/* Right side */}
        <div className="flex items-center gap-3">
          <button className="text-sm font-medium text-primary hover:opacity-90">
            Contact
          </button>
        </div>

      </div>
    </div>
  )
}

export default Header
