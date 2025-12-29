import "./SecureTabs.css";

export default function SecureTabs() {

    return(        
      <div className="flex secure-tabs">
        <section className="container flex">
          <div className="card"><i className="fa-solid fa-dollar-sign"></i><h1>Best Price Guarantee</h1></div>
          <div className="card"><i className="fa-solid fa-lock"></i><h1>Safe And Secure</h1></div>
          <div className="card"><i className="fa-solid fa-thumbs-up"></i><h1>Best Travel Agents</h1></div>
          <div className="card"><i className="fa-solid fa-list"></i><h1>Travel Guidelines</h1></div>
        </section>
      </div>
    )
}