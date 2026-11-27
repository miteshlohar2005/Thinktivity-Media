import SEO from '../components/SEO'
import Hero from '../components/Hero/Hero'
import {
  AgencyIntro,
  HomeServicesOverview,
  BrandsAndInfluencers,
  FeaturedCampaignConcepts,
  HowWeWork,
  FinalContactCTA
} from '../components/HomeSections/HomeSections'

export default function Home() {
  return (
    <>
      <SEO
        title="Thinktivity Media | Influencer Marketing Agency"
        description="Thinktivity Media is an influencer marketing agency driven by Strategy, Creativity, and Impact. Connecting forward-thinking brands with high-performing creators."
        canonicalPath="/"
        ogImage="/images/hero-creator-review.jpg"
      />
      <Hero />
      <AgencyIntro />
      <HomeServicesOverview />
      <BrandsAndInfluencers />
      <FeaturedCampaignConcepts />
      <HowWeWork />
      <FinalContactCTA />
    </>
  )
}
