import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

// Reusable box: any component can pass its own title and content
export default function Card({ title, children }) {
  const { theme } = useContext(ThemeContext);
  return (
    <section className={`card ${theme}`}>
      <h2>{title}</h2>
      {children}
    </section>
  );
}
