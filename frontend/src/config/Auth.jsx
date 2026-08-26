import { createContext, useContext, useState, useMemo } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

  const [account, setAccount] = useState(null);

  const contextValue = useMemo(() => {
    return {account, setAccount}
  }, [account]);

  return (
    <AuthContext.Provider value={contextValue}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);