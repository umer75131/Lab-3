import { useContext } from "react";
import { UserContext } from "../context/UserContext";
import Card from "./Card";

// Uses the Context API only
export default function UserPanel() {
  const { user, setUser } = useContext(UserContext);
  const isGuest = user === "Guest";

  return (
    <Card title="User (Context API)">
      <p>Current user: <strong>{user}</strong></p>
      <button onClick={() => setUser(isGuest ? "John Doe" : "Guest")}>
        {isGuest ? "Login" : "Logout"}
      </button>
    </Card>
  );
}
