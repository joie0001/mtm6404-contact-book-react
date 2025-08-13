import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { fetchAllContacts } from '../services/contacts'

function ContactListPage() {
  const [isLoading, setIsLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState('')
  const [contacts, setContacts] = useState([])
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    let isMounted = true
    fetchAllContacts()
      .then((items) => {
        if (!isMounted) return
        setContacts(items)
      })
      .catch((err) => {
        if (!isMounted) return
        setErrorMessage(err?.message || 'Failed to load contacts')
      })
      .finally(() => {
        if (!isMounted) return
        setIsLoading(false)
      })
    return () => {
      isMounted = false
    }
  }, [])

  const filteredContacts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    if (!query) return contacts
    return contacts.filter((c) => {
      const fullName = `${c.firstName || ''} ${c.lastName || ''}`.trim().toLowerCase()
      return fullName.includes(query)
    })
  }, [contacts, searchQuery])

  return (
    <section className="page contacts-list-page">
      <div className="page-header">
        <h2>Contacts</h2>
        <div className="page-actions">
          <Link className="button primary" to="/contacts/new">New Contact</Link>
        </div>
      </div>

      <div className="search-box">
        <input
          type="text"
          placeholder="Search by name..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          aria-label="Search contacts by first or last name"
        />
      </div>

      {isLoading && <p>Loading contacts...</p>}
      {errorMessage && <p className="error">{errorMessage}</p>}

      {!isLoading && !errorMessage && (
        <ul className="contacts-list">
          {filteredContacts.length === 0 && <li>No contacts found.</li>}
          {filteredContacts.map((contact) => (
            <li key={contact.id} className="contact-item">
              <Link to={`/contacts/${contact.id}`} className="contact-link">
                <span className="contact-name">{`${contact.lastName || ''}, ${contact.firstName || ''}`}</span>
                {contact.email && <span className="contact-email">{contact.email}</span>}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default ContactListPage