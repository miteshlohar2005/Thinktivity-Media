import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

const routeTitles = {
  '/': 'Thinktivity Media | Influencer Marketing Agency',
  '/about': 'About Us | Thinktivity Media',
  '/services': 'Services | Thinktivity Media',
  '/for-brands': 'For Brands | Thinktivity Media',
  '/for-influencers': 'For Influencers | Thinktivity Media',
  '/campaigns': 'Our Work & Campaigns | Thinktivity Media',
  '/contact': 'Contact Us | Thinktivity Media'
}

export default function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    document.title = routeTitles[pathname] || 'Thinktivity Media | Influencer Marketing Agency'
  }, [pathname])

  return null
}
