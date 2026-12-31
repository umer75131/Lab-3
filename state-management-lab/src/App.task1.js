import React, { useContext } from "react";
import { UserContext, UserProvider } from "./context/UserContext";
const UserProfile = () => {
  const { user, setUser } = useContext(UserContext);
  return (
    <div>
      <h1>Welcome, {user}!</h1>
      <button onClick={() => setUser("John Doe")}>Login</button>
    </div>
  );
};
const App = () => {
  return (
    <UserProvider>
      <UserProfile />
    </UserProvider>
  );
};
export default App;
