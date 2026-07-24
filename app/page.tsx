'use client'
import { websiteConfig } from '@/config/websiteConfig';
import { Phone, MapPin, Star, Clock, UserRound, UserRoundPen } from 'lucide-react';
import { useRouter } from 'next/navigation';
import CustomSection from '@/components/CustomSection/CustomSection';
import Footer from '@/components/Footer/Footer';
import GoogleMap from '@/components/GoogleMap/GoogleMap';
import Header from '@/components/Header';
import Hero from '@/components/Hero/Hero';
import ImageGallery from '@/components/ImageGallery/ImageGallery';
import Services from '@/components/Services/Services';
import TrustBar from '@/components/TrustBar/TrustBar';
import { usePageTitle } from '@/utils/usePageTitle';
import Link from 'next/link';
import Spacing from '@/components/Spacing/Spacing';
import Review from '@/components/Review/Review';

export default function HomePage () {
	const router = useRouter();
   usePageTitle(`Home | ${websiteConfig.name}`);

	return (<>
		<Header />

		<Hero 
			name={websiteConfig.hero.headline} 
			description={websiteConfig.hero.description} 
			style="version-2" backgroundOpacity={0.55}
			actions={[
				{
					label: "Get Free Quote", buttonStyle: "normal", type: "action",
					action: () => router.push("/get-quote"), buttonSize: "sm"
				},
				{
					label: <><Phone size={18} /> {websiteConfig.phoneNumber}</>, buttonStyle: "outline-accent-color", type: "link",
					href: `tel:${websiteConfig.phoneNumber.replaceAll(' ','')}`, buttonSize: "sm"
				},
			]}
		/>

		<TrustBar 
			textColor="white" bgColor="accent-color-70"
			trustItems={[
				{ icon: <MapPin />, label: "GLASGOW" },
				{ icon: <Star fill="white" />, label: "5 STAR SERVICE" },
				{ icon: <Clock />, label: "OPEN 24/7" },
			]}
		/>

		<CustomSection 
			textColor="black" bgColor="white"
			customSectionConfig={{
				title: "ABOUT US", type: "version-2", titleSize: "l",
				image: "/assets/about-us.jpg", align: "left", 
				icon: <UserRound size={40} />, imagePosition: "right"
			}}
		>
			{websiteConfig.aboutUs.map((content, index) => (
				<div key={index} className="text-s full pd-05 line-height-14">{content}</div>
			))}
		</CustomSection>
		
		<CustomSection 
			textColor="black" bgColor="accent-color-30"
			customSectionConfig={{
				title: "Our Services".toUpperCase(),
				titleSize: "l", type: "version-1", align: "left"
			}}
		>
			<div className="text-m pd-1 full text-left mb-2">{websiteConfig.servicesDescriptionCopy}</div>
			<Services
				type="style-3"
				services={websiteConfig.services}
				nameSize="m"
			/>
		</CustomSection>
		
		<CustomSection 
			textColor="black" bgColor="white"
			customSectionConfig={{
				title: "Gallery".toUpperCase(),
				titleSize: "l", type: "version-1", align: "left"
			}}
		>
			<div className="text-m pd-1 full text-left">Check out some of our recent work</div>
			<div className="box mt-1">
				<ImageGallery images={websiteConfig.landingPageImages} />
			</div>
		</CustomSection>

		<CustomSection
			bgColor="accent-color-30" textColor="black"
			customSectionConfig={{
				title: "What Our Customers Say".toUpperCase(), type: "version-1", align: "left"
			}}
		>
			<Spacing />
			<div className="box full dfb wrap gap-10">
				{websiteConfig.reviews.map(review => <Review key={review.name} review={review} />)}
			</div>
			<Spacing />
			<div className="box full">
				<button className="s pd-15 pdx-3" onClick={() => router.push("/review-us")}><UserRoundPen size={18} /> Write a review</button>
			</div>
		</CustomSection>

		<CustomSection 
			textColor="black" bgColor="accent-color-10"
			customSectionConfig={{
				title: "Find us in Reading".toUpperCase(),
				titleSize: "l", type: "version-1", align: "left"
			}}
		>
			<div className="text-m pd-1 full dfb align-center gap-5">
				<MapPin size={24} />
				{websiteConfig.address}
			</div>
			<div className="box mt-1">
				<GoogleMap />
			</div>
		</CustomSection>
		
		<CustomSection 
			textColor="black" bgColor="accent-color-30"
			customSectionConfig={{
				title: <>READY TO TAKE THE NEXT STEP?<br />GET A QUOTE TODAY!</>,
				titleSize: "l", type: "version-1", align: "center"
			}}
		>
			<div className="box full dfb justify-center mt-4">
				<Link href='/get-quote'>
					<button className="sm pd-15 pdx-3">GET QUOTE</button>
				</Link>
			</div>
		</CustomSection>

		<CustomSection 
			textColor="black" bgColor="#f1f1f1"
			customSectionConfig={{
				title: "OPENING HOURS", titleSize: "xxl", type: "version-1", 
				align: "left", icon: <Clock size={40} />
			}}
		>
			{Object.keys(websiteConfig.openingTimes).map((key: any) => (
				<div key={key} className="text-sm full pd-05"><b>{key}:</b> {(websiteConfig.openingTimes as any)[key]}</div>
			))}
		</CustomSection>

		<Footer />
	</>)}
