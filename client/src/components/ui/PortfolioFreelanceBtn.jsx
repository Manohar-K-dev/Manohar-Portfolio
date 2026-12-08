import { FolderKanban, Handshake } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";

const PortfolioFreelanceBtn = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const isFreelance = location.pathname.startsWith("/freelance");
  const isPortfolio = location.pathname.startsWith("/portfolio");

  return (
    <div className="hidden md:flex items-center gap-3 select-none">
      {/* Portfolio */}
      <div
        onClick={() => navigate("/portfolio")}
        className={`flex items-center gap-2 group px-4 py-2 rounded-full cursor-pointer shadow-[0px_7px_29px_0px_rgba(100,100,111,0.2)] transition-all duration-300 ease-out md:hover:scale-[1.03] ${isPortfolio ? "text-orange-600 bg-orange-100" : "text-gray-600"
          }`}
        title="Portfolio"
      >
        <FolderKanban className="size-4" />
        {isPortfolio && (
          <span
            className={`hidden lg:block text-sm transition-all duration-300 ${isPortfolio
              ? "opacity-100 translate-x-0"
              : "opacity-0 -translate-x-2"
              }`}
          >
            Portfolio
          </span>
        )}
      </div>
      {/* Freelance */}
      <div
        // onClick={() => navigate("/freelance")}
        onClick={() => navigate("/portfolio")}
        className={`flex items-center gap-2 px-4 py-2 rounded-full cursor-pointer shadow-[0px_7px_29px_0px_rgba(100,100,111,0.2)] transition-all duration-300 ease-out md:hover:scale-[1.03] ${isFreelance ? "text-blue-600 bg-blue-100" : "text-gray-600"
          }`}
        title="Freelance"
      >
        <Handshake className="size-4" />
        {isFreelance && (
          <span
            className={`hidden lg:block text-sm ${isFreelance
              ? "opacity-100 translate-x-0"
              : "opacity-0 -translate-x-2"
              }`}
          >
            Freelance
          </span>
        )}
      </div>
    </div>
  );
};

export default PortfolioFreelanceBtn;
