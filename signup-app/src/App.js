import { useState } from "react";
import ContactList from "./components/ContactList";
import SignUpForm from "./components/SignUpForm";

const startingContacts = ["Ahmed", "Ayesha", "Bilal", "Fatima", "Hamza"];

export default function App() {
  const [contacts, setContacts] = useState(startingContacts);
  const [selected, setSelected] = useState("");
  const [message, setMessage] = useState("");

  const selectContact = (name) => {
    setSelected(name);
    setMessage(`You selected ${name}.`);
  };

  // Returns true when the user was added, so the form knows it can clear itself
  const signUp = (name) => {
    const exists = contacts.some((c) => c.toLowerCase() === name.toLowerCase());
    if (exists) {
      setMessage(`${name} is already registered.`);
      return false;
    }
    setContacts([...contacts, name]);
    setSelected(name);
    setMessage(`Welcome, ${name}! Your sign-up was successful.`);
    return true;
  };

  return (
    <div className="page">
      <ContactList contacts={contacts} selected={selected} onSelect={selectContact} />
      <SignUpForm onSignUp={signUp} message={message} setMessage={setMessage} />
    </div>
  );
}
