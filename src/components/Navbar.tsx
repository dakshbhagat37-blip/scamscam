import { Shield } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";

const Navbar = () => {
  const location = useLocation();
  const isHome = location.pathname === "/";

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl">
      <div className="container max-w-5xl mx-auto flex items-center justify-between h-14 px-4">
        <Link to="/" className="flex items-center gap-2 font-bold text-lg">
          <Shield className="w-5 h-5 text-primary" strokeWidth={1.5} />
          <span>ScamShield</span>
          <span className="text-primary">AI</span>
        </Link>

        <div className="flex items-center gap-1">
          <Link
            to="/"
            className={cn(
              "px-3 py-1.5 rounded-xl text-sm font-medium transition-colors",
              isHome ? "bg-secondary text-foreground" : "text-muted-foreground hover:text-foreground"
            )}
          >
            Home
          </Link>
          <Link
            to="/tool"
            className={cn(
              "px-3 py-1.5 rounded-xl text-sm font-medium transition-colors",
              !isHome ? "bg-secondary text-foreground" : "text-muted-foreground hover:text-foreground"
            )}
          >
            Scan Tool
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
