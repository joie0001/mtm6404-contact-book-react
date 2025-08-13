import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { createContact, fetchContactById, updateContact } from '../services/contacts'

function ContactFormPage({ mode }) {
  const isEditMode = mode === 'edit'
  const { contactId } = useParams()
  const navigate = useNavigate()

  const [formValues, setFormValues] = useState({ firstName: '', lastName: '', email: '', phone: '', notes: '' })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isLoading, setIsLoading] = useState(isEditMode)
  const [errorMessage, setErrorMessage] = useState('')

  useEffect(() => {
    let isMounted = true
    if (isEditMode && contactId) {
      setIsLoading(true)
      fetchContactById(contactId)
        .then((c) => {
          if (!isMounted) return
          if (!c) {
            setErrorMessage('Contact not found')
            return
          }
          setFormValues({
            firstName: c.firstName || '',
            lastName: c.lastName || '',
            email: c.email || '',
            phone: c.phone || '',
            notes: c.notes || '',
          })
        })
        .catch((err) => {
          if (!isMounted) return
          setErrorMessage(err?.message || 'Failed to load contact')
        })
        .finally(() => {
          if (!isMounted) return
          setIsLoading(false)
        })
    }
    return () => {
      isMounted = false
    }
  }, [isEditMode, contactId])

  function handleChange(event) {
    const { name, value } = event.target
    setFormValues((prev) => ({ ...prev, [name]: value }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setErrorMessage('')

    const firstName = formValues.firstName.trim()
    const lastName = formValues.lastName.trim()
    const email = formValues.email.trim()
    if (!firstName || !lastName || !email) {
      setErrorMessage('First name, last name, and email are required')
      return
    }

    try {
      setIsSubmitting(true)
      if (isEditMode && contactId) {
        const updated = await updateContact(contactId, formValues)
        navigate(`/contacts/${updated.id}`)
      } else {
        const created = await createContact(formValues)
        navigate(`/contacts/${created.id}`)
      }
    } catch (err) {
      setErrorMessage(err?.message || 'Failed to save contact')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className="page contact-form-page">
      <div className="page-header">
        <h2>{isEditMode ? 'Edit Contact' : 'New Contact'}</h2>
      </div>

      {isLoading && <p>Loading...</p>}
      {errorMessage && <p className="error">{errorMessage}</p>}

      {!isLoading && (
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <label htmlFor="firstName">First Name</label>
            <input id="firstName" name="firstName" type="text" value={formValues.firstName} onChange={handleChange} required />
          </div>
          <div className="form-row">
            <label htmlFor="lastName">Last Name</label>
            <input id="lastName" name="lastName" type="text" value={formValues.lastName} onChange={handleChange} required />
          </div>
          <div className="form-row">
            <label htmlFor="email">Email</label>
            <input id="email" name="email" type="email" value={formValues.email} onChange={handleChange} required />
          </div>
          <div className="form-row">
            <label htmlFor="phone">Phone</label>
            <input id="phone" name="phone" type="tel" value={formValues.phone} onChange={handleChange} />
          </div>
          <div className="form-row">
            <label htmlFor="notes">Notes</label>
            <textarea id="notes" name="notes" rows="4" value={formValues.notes} onChange={handleChange} />
          </div>

          <div className="form-actions">
            <button className="button primary" type="submit" disabled={isSubmitting}>
              {isEditMode ? 'Save Changes' : 'Create Contact'}
            </button>
          </div>
        </form>
      )}
    </section>
  )
}

export default ContactFormPage