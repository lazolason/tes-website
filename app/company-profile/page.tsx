import { buildMetadata } from "@/lib/seo";
import CompanyProfileContent from "@/components/company-profile/CompanyProfileContent";
import "./company-profile.css";

const companyProfileImage = {
  url: "/og/company-profile.png",
  width: 1200,
  height: 630,
  alt: "Mexel Energy Sustain company profile social preview",
};

export const metadata = buildMetadata({
  title: "Company Profile | Mexel Energy Sustain",
  description:
    "Interactive company profile covering TES methodology, deployment model and the engineering case for Mexel(R)432 in heavy industry.",
  path: "/company-profile/",
  image: companyProfileImage,
  socialTitle: "Company Profile | Mexel Energy Sustain",
  socialDescription:
    "Explore the Mexel Energy Sustain company profile, including TES methodology, deployment model and engineering positioning.",
});

export default function CompanyProfilePage() {
  return (
    <div className="bg-white pt-14 sm:pt-16 md:pt-20">
      <CompanyProfileContent />
    </div>
  );
}
