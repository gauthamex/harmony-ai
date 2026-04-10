import { useLocation } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center px-6">
      <div className="text-center rounded-[28px] border border-border bg-card/90 px-10 py-12 shadow-[0_18px_45px_rgba(3,8,20,0.24)]">
        <h1 className="mb-4 text-4xl font-bold">404</h1>
        <p className="mb-4 text-xl text-muted-foreground">This page does not exist in Harmony.</p>
        <a href="/" className="text-primary underline hover:text-primary/90">
          Return home
        </a>
      </div>
    </div>
  );
};

export default NotFound;
