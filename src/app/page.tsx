import BlogArticles from "@/components/BlogArticles";
import FeatureShowcase from "@/components/FeatureShowcase";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import ImpactFeatures from "@/components/ImpactFeatures";
import TrustedBy from "@/components/TrustedBy";

export default function Home() {
	return (
		<main>
			<Hero />
			<TrustedBy />
			<ImpactFeatures />
			<FeatureShowcase />
			<HowItWorks />
			<BlogArticles />
			<Footer />
		</main>
	);
}
