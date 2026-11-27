import { Link } from 'react-router-dom'
import './Pages.css'

export default function NotFound() {
  return (
    <div className="page-container not-found-page">
      <div className="container">
        <div className="not-found-content">
          <span className="not-found-badge mono">404 ERROR</span>
          <h1 className="not-found-title">Page Not Found</h1>
          <p className="not-found-desc">
            The page you are looking for does not exist or has been moved. Explore our agency services or return home.
          </p>
          <div className="not-found-actions">
            <Link to="/" className="btn btn-primary">
              <i className="ri-home-4-line"></i> Back to Home
            </Link>
            <Link to="/services" className="btn btn-outline">
              View Services <i className="ri-arrow-right-line"></i>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
