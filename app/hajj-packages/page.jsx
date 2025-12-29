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
                    <h1>Umrah Packages</h1>
                    <p>We help you get Your Umrah Organized from Bangladesh.</p>
                </div>
            
            </div>
            <PackageList heading={"Hajj Packages From Bangladesh"}/>
            <AboutSection/>
            <SecureTabs/>
        </div>
    )
}