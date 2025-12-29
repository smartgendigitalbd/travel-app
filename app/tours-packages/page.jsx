import PackageList from "@/components/PackageList";
import AboutSection from "@/components/AboutSection";
import SecureTabs from "@/components/SecureTabs";


import "./style.css";


export default function Umrah() {




    return(
        <div className="page">

            <div className="flex">
        
            {/* Hero Section */}
            <div className="visa-hero">
                <h1>Tours Packages</h1>
                <p>We help you get Your Tours Organized for the world’s most popular destinations.</p>
            </div>
            
            </div>


            <PackageList heading={"Tour Packages From Bangladesh"}/>
            <AboutSection/>
            <SecureTabs/>
        </div>
    )
}