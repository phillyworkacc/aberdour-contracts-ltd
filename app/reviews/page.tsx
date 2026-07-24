'use client'
import CustomSection from "@/components/CustomSection/CustomSection"
import Footer from "@/components/Footer/Footer"
import Header from "@/components/Header"
import SectionBannerTitle from "@/components/SectionBannerTitle"
import Review from "@/components/Review/Review"
import { websiteConfig } from '@/config/websiteConfig'
import { usePageTitle } from "@/utils/usePageTitle"

export default function ReviewUsPage () {
   usePageTitle(`Reviews | ${websiteConfig.name}`);

   return (<>
      <Header />
      <SectionBannerTitle
         eyebrow='reviews'
         title="Testimonials"
         description="What Our Customers Say"
      />
      <CustomSection
         bgColor="#e0e0e0" textColor="black"
         customSectionConfig={{ title: "", type: "version-1", align: "left" }}
      >
			<div className="box full dfb wrap gap-10">
				{websiteConfig.reviews.map(review => <Review key={review.name} review={review} />)}
			</div>
      </CustomSection>
      <Footer />
   </>)
}
