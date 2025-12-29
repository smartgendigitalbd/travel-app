import "./Footer.css";


export default function Footer() {



    return(
        <footer className="flex">
            <section className="container grid">
                <div className="quick-links flex">
                    <h2>Links</h2>
                    <a href="/">Home</a>
                    <a href="/about">About us</a>
                    <a href="/umrah-packages">Umrah Packages</a>
                    <a href="/hajj-packages">Hajj Packages</a>
                    <a href="/tours-packages">Tours Packages</a>
                    <a href="/visa-services">Visa Services</a>
                    <a href="/blogs">Blogs</a>
                    <a href="/contact-us">Contact</a>
                </div>
                <div className="contact flex">
                    <h2>Contuct Us</h2>
                    <div className="address"><i className="fa-solid fa-location-dot"></i>125/10, SK Olaza, Savar</div>
                    <div className="phone"><i className="fa-solid fa-phone"></i>+8801648898563</div>
                    <div className="email"><i className="fa-solid fa-envelope"></i>kj@gmail.com</div>
                    <div className="socials flex">
                        <a href="#fb.com"><i className="fa-brands fa-facebook-f"></i></a>
                        <a href="#whatsapp"><i className="fa-brands fa-whatsapp"></i></a>
                        <a href="#linkedin"><i className="fa-brands fa-linkedin"></i></a>
                        <a href="#yt"><i className="fa-brands fa-youtube"></i></a>
                    </div>
                </div>
                <div className="about flex">
                    <h2>SD Travel & Tours</h2>
                    <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Accusamus, ratione quasi laboriosam a alias quo unde mollitia! Inventore, culpa laboriosam molestias, vitae asperiores non incidunt, id doloremque excepturi error animi.
                        Lorem ipsum dolor sit amet consectetur, adipisicing elit. Accusamus sit at quia laborum commodi dolores nam impedit sapiente, ut blanditiis praesentium natus! Tenetur corporis sunt iure sint fugiat esse non.
                        Lorem, ipsum dolor sit amet consectetur adipisicing elit. Ipsa ex dolores ea quis rem enim provident, nostrum distinctio? Sed officiis quisquam facilis distinctio soluta odio saepe eligendi eaque est sit!</p>
                </div>
            </section>
        </footer>
    )
}