import { useState, useEffect } from "react"
import ContactForm from "./components/ContactForm"
import ContactList from "./components/ContactList"
import "./App.css"

function App() {
  const [contacts, setContacts] = useState([])


  useEffect(() => {
  console.log("Список контактов обновлён", contacts)
  }, [contacts])


  const addContact = (contact) => {
  setContacts([...contacts, contact])
  };


  const deleteContact = (id) => {
  setContacts(contacts.filter(c => c.id !== id))
  }


return (
  <div className="app">
    <h1 className="app__title">Contact Manager</h1>
      <ContactForm onAdd={addContact} />
      <ContactList contacts={contacts} onDelete={deleteContact} />
  </div>
);
}


export default App

// Thank you Aktan Agai for this wonderful semester, see ya -> next semester <- (check it on spotify btw)