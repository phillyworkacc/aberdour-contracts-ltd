'use client'
import CustomSection from '@/components/CustomSection/CustomSection'
import Header from '@/components/Header'
import Footer from '@/components/Footer/Footer'
import ImageGallery from '@/components/ImageGallery/ImageGallery'
import { websiteConfig } from '@/config/websiteConfig'
import { usePageTitle } from '@/utils/usePageTitle'
import SectionBannerTitle from '@/components/SectionBannerTitle'

export default function GalleryPage () {
	usePageTitle(`Gallery | ${websiteConfig.name}`);

   return (<>
      <Header />
      <SectionBannerTitle
         eyebrow='gallery'
         title="Our Work"
         description="Check out some of our recent work"
      />
		<CustomSection 
			textColor="black" bgColor="accent-color-10"
			customSectionConfig={{ title: "", titleSize: "l", type: "version-1", align: "left" }}
		>
			<div className="box full">
            <ImageGallery images={websiteConfig.galleryImages} />
			</div>
		</CustomSection>
      <Footer />
   </>)
}
