import { createContext, useContext } from "react";

export const CursorContext = createContext({
  setCursor: () => {},
  resetCursor: () => {},
});

export function useCursor() {
  return useContext(CursorContext);
}
