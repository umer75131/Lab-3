import { useContext } from "react";
import { Provider } from "react-redux";
import store from "./redux/store";
import { UserProvider } from "./context/UserContext";
import { ThemeContext, ThemeProvider } from "./context/ThemeContext";
import ThemeToggle from "./components/ThemeToggle";
import UserPanel from "./components/UserPanel";
import CounterPanel from "./components/CounterPanel";
import Summary from "./components/Summary";

function Page() {
  const { theme } = useContext(ThemeContext);
  return (
    <main className={`page ${theme}`}>
      <h1>Combined State Management</h1>
      <ThemeToggle />
      <UserPanel />
      <CounterPanel />
      <Summary />
    </main>
  );
}

export default function App() {
  return (
    <Provider store={store}>
      <ThemeProvider>
        <UserProvider>
          <Page />
        </UserProvider>
      </ThemeProvider>
    </Provider>
  );
}
