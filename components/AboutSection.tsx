
import YouTubeLazy from "./YoutubeLazy";
import "./About.css"

export default function AboutSection() {



    return(        
      <div className="about flex">
        <section className="grid">
          <div className="texts">
            <h2>ABOUT SD TRAVEL AGENCY</h2>
            <p> quo placeat ratione fuga doloribus harum aliquam minima optio sint. Consequatur molestiae molestias, non omnis consequuntur nesciunt quaerat! Similique incidunt quisquam quam ipsum eaque aspernatur, eum deserunt officia vero.
            Quas nam illo, neque alias sequi obcaecati animi ducimus, excepturi at placeat repellat ratione aliquam voluptate, corrupti sunt consequatur quia odit! Ab laudantium harum ipsum quidem debitis iusto accusantium voluptatibus.
            Tenetur, eos! Numquam quas dolor quae qui consequatur eaque repellendus voluptate aut tempore dolorem, ex perspiciatis minus maxime. Magni esse tempora repellat eius temporibus sunt soluta aperiam perspiciatis tenetur ullam.</p>
          </div>
          <div className="video">
            <YouTubeLazy videoId="EVG-IH8cMYs"/>
          </div>
        </section>
      </div>
    )
}