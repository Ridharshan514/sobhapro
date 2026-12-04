import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Home, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SEOHead } from "@/components/seo/SEOHead";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-4">
      <SEOHead
        title="Page Not Found | SobhaPro"
        description="The page you're looking for doesn't exist. Return to SobhaPro for premium property advisory."
        noIndex
      />
      <div className="text-center max-w-md">
        <div className="mb-6 text-8xl font-bold text-primary/20">404</div>
        <h1 className="mb-3 text-3xl font-bold text-foreground">Page Not Found</h1>
        <p className="mb-8 text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button asChild className="bg-primary text-primary-foreground">
            <Link to="/" className="flex items-center gap-2">
              <Home className="w-4 h-4" />
              Back to Home
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link to="/properties" className="flex items-center gap-2">
              <ArrowLeft className="w-4 h-4" />
              View Properties
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
