import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { deleteContactById, fetchContactById } from '../services/contacts'

function ContactDetailPage() {
  const { contactId } = useParams()
  const navigate = useNavigate()
  const [contact, setContact] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState('')

  useEffect(() => {
    let isMounted = true
    setIsLoading(true)
    fetchContactById(contactId)
      .then((c) => {
        if (!isMounted) return
        setContact(c)
        if (!c) setErrorMessage('Contact not found')
      })
      .catch((err) => {
        if (!isMounted) return
        setErrorMessage(err?.message || 'Failed to load contact')
      })
      .finally(() => {
        if (!isMounted) return
        setIsLoading(false)
      })
    return () => {
      isMounted = false
    }
  }, [contactId])

  async function handleDelete() {
    if (!contactId) return
    const confirmed = window.confirm('Delete this contact? This action cannot be undone.')
    if (!confirmed) return
    try {
      await deleteContactById(contactId)
      navigate('/')
    } catch (err) {
      alert(err?.message || 'Failed to delete contact')
    }
  }

  return (
    <section className="page contact-detail-page">
      <div className="page-header">
        <h2>Contact Details</h2>
        {contact?.id && (
          <div className="page-actions">
            <Link className="button" to={`/contacts/${contact.id}/edit`}>Edit</Link>
            <button className="button danger" onClick={handleDelete}>Delete</button>
          </div>
        )}
      </div>

      {isLoading && <p>Loading...</p>}
      {errorMessage && <p className="error">{errorMessage}</p>}

      {!isLoading && !errorMessage && contact && (
        <div className="contact-details">
          <dl>
            <dt>Name</dt>
            <dd>{`${contact.firstName || ''} ${contact.lastName || ''}`.trim()}</dd>

            {contact.email && (
              <>
                <dt>Email</dt>
                <dd><a href={`mailto:${contact.email}`}>{contact.email}</a></dd>
              </>
            )}

            {contact.phone && (
              <>
                <dt>Phone</dt>
                <dd><a href={`tel:${contact.phone}`}>{contact.phone}</a></dd>
              </>
            )}

            {contact.notes && (
              <>
                <dt>Notes</dt>
                <dd>{contact.notes}</dd>
              </>
            )}
          </dl>
        </div>
      )}
    </section>
  )
}

export default ContactDetailPage