import TeamCard from "../components/Card/TeamCard/TeamCard";
import { ourTeams } from "../utils/Constant";
import "../styles/Team.css";

export default function Team() {
  return (
    <div className="teamContainer">
      <header>
        <h1>
          Our Sharp
          <br />
          Shooters
        </h1>
        <p>
          Meet the Mafias – the crazy ones, the misfits, the rebels, the square
          pegs in round holes, the ones who have set out on the journey to
          change the world.
        </p>
      </header>
      <section>
        {ourTeams.map((e, index) => {
          return (
            <div key={index} id="teamCardBox">
              <TeamCard
                cardId={index}
                empName={e.empName}
                empTitle={e.empTitle}
                empDescriptions={e.empDescriptions}
                empPictures={e.empPictures}
                key={index}
              />
            </div>
          );
        })}
      </section>
    </div>
  );
}
