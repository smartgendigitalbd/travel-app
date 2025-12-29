import Image from "next/image";
import PackageList from "@/components/PackageList";
import SecureTabs from "@/components/SecureTabs";
import NewsLetter from "@/components/NewsLetter";
import AboutSection from "@/components/AboutSection";
import Hero from "@/components/Hero";
import "./style.css"
export default function Home() {
  return (
    <main>
      <div>
        <Hero/>
      </div>
      <div>
        <PackageList heading={"Hajj And Umrah Packages From BANGLADESH"}/>
      </div>
      <div>
        <AboutSection/>
      </div>
      <div>
        <SecureTabs/>
      </div>
      <div>
        <NewsLetter/>
      </div>
    </main>
  );
}
