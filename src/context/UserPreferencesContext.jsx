import { createContext, useState, useMemo } from "react";

export const UserPreferencesContext = createContext(null);

export function UserPreferencesProvider({ children }) {
  const [theme, setTheme] = useState("light");
  const [bubbleStyle, setBubbleStyle] = useState("rounded");

  const value = useMemo(
    () => ({ theme, setTheme, bubbleStyle, setBubbleStyle }),
    [theme, bubbleStyle],
  );

  return (
    <UserPreferencesContext.Provider value={value}>
      {children}
    </UserPreferencesContext.Provider>
  );
}
