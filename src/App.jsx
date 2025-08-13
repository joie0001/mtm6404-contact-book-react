import { Link, Routes, Route, Navigate } from 'react-router-dom'
import './App.css'
import ContactListPage from './pages/ContactListPage'
import ContactDetailPage from './pages/ContactDetailPage'
import ContactFormPage from './pages/ContactFormPage'

function App() {
  return (
    <div className="app-shell">
      <header className="app-header">
        <h1>
          <Link to="/">Contact Book</Link>
        </h1>
        <nav className="app-nav">
          <Link to="/">Contacts</Link>
          <Link to="/contacts/new">New Contact</Link>
        </nav>
      </header>
      <main className="app-main">
        <Routes>
          <Route path="/" element={<ContactListPage />} />
          <Route path="/contacts/new" element={<ContactFormPage mode="create" />} />
          <Route path="/contacts/:contactId" element={<ContactDetailPage />} />
          <Route path="/contacts/:contactId/edit" element={<ContactFormPage mode="edit" />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
