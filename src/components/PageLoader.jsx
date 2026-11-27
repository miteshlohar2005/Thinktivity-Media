import './PageLoader.css'

export default function PageLoader() {
  return (
    <div className="page-loader-wrap" role="status" aria-label="Loading page content">
      <div className="page-loader-spinner">
        <div className="spinner-ring"></div>
        <div className="spinner-core"></div>
      </div>
      <span className="page-loader-text mono">THINKTIVITY MEDIA</span>
    </div>
  )
}
