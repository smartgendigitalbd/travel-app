import "./TopBar.css";


export default function TopBar() {


    return(
        <div className="top-bar flex">
            <section className="container flex">
                <div className="emails">
                    <p><i className="fa-solid fa-envelope"></i>info@sdtravel.com</p>
                </div>
                <div className="phones">
                    <p><i className="fa-solid fa-phone"></i>+8801648865239</p>
                </div>
                <div className="socials flex">
                    <a href="#fb.com"><i className="fa-brands fa-facebook-f"></i></a>
                    <a href="#whatsapp"><i className="fa-brands fa-whatsapp"></i></a>
                    <a href="#linkedin"><i className="fa-brands fa-linkedin"></i></a>
                    <a href="#yt"><i className="fa-brands fa-youtube"></i></a>
                    <a href="#twitter"><i className="fa-brands fa-twitter"></i></a>
                </div>
            </section>
        </div>
    )
}