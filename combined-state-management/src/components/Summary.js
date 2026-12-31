import { useContext } from "react";
import { useSelector } from "react-redux";
import { UserContext } from "../context/UserContext";
import Card from "./Card";

// Reads from the Context API and from Redux in the same component
export default function Summary() {
  const { user } = useContext(UserContext);
  const count = useSelector((state) => state.count);

  return (
    <Card title="Summary (Context API + Redux)">
      <p>{user} has a counter value of {count}.</p>
    </Card>
  );
}
