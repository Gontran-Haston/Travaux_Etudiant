import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import notFound from "@/assets/notFound.svg";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="text-center">
        <div className="flex flex-col items-center">
          <a
            href="/"
            className="capitalize no-underline 
            hover:text-black hover:no-underline 
            bg-white/80 px-4 py-2 rounded mt-4 shadow"
          >
            Home
          </a>
          <img src={notFound} alt="Not Found"
          className="h-64 w-64 object-cover ml-20"/>
        </div>
        <h1 className="text-4xl font-bold mb-4">404</h1>
        <p className="text-xl text-gray-600 mb-4">Oops! Page not found</p>
      </div>
    </div>
  );
};

export default NotFound;
