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
