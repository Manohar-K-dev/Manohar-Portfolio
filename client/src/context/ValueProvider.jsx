import { useEffect, useState } from "react";
// Context
import MainContact from "./MainContact";

const ValueProvider = ({ children }) => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 4000);

    return () => clearTimeout(timer);
  }, []);

  const valueContext = {
    isLoading,
    setIsLoading,
  };

  return (
    <MainContact.Provider value={valueContext}>{children}</MainContact.Provider>
  );
};

export default ValueProvider;
