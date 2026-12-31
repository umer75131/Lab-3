export default function ContactList({ contacts, selected, onSelect }) {
  return (
    <aside className="contacts">
      <h2>Contacts</h2>
      <ul>
        {contacts.map((name) => (
          <li key={name}>
            <button
              className={name === selected ? "contact active" : "contact"}
              onClick={() => onSelect(name)}
            >
              {name}
            </button>
          </li>
        ))}
      </ul>
    </aside>
  );
}
