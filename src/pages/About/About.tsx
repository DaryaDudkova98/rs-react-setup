import avatarImg from '../../img/avatar.jpg';
import './about.css';

function AuthorPortal() {
  return (
    <div className="about__portal">
      <div className="about__orbit">
        <span className="about__sat" />
      </div>
      <div className="about__orbit about__orbit--outer" />
      <div className="about__avatar">
        <img src={avatarImg} alt="Darya Dudkova" />
      </div>
    </div>
  );
}

export function About() {
  return (
    <section className="about">
      <div className="about__left">
        <span className="about__kicker">DEVELOPER PROFILE</span>
        <h1 className="about__title">DARYA DUDKOVA</h1>
        <p className="about__text">
          Hi! My name is <b>Darya</b>. I&apos;m a full-stack developer student at <b>RS School</b>{' '}
          from Minsk, currently exploring modern React architecture, TypeScript, and clean
          client-side routing.
        </p>
        <p className="about__text">
          Right now I work as an accountant and study programming to transition into a tech career.
          Learning development already helps me automate workflows at my current job — I can write
          clearer technical specs for developers, which helps them deliver features faster and has
          already led to many improvements.
        </p>
        <p className="about__text">
          This <b>Rick &amp; Morty Character Catalog</b> was created as Task 2 of the RS School
          React course. It demonstrates declarative routing with <b>React Router</b>, URL-synced
          pagination and search, and a master-detail dossier panel rendered via{' '}
          <b>&lt;Outlet /&gt;</b>.
        </p>
        <div className="about__actions">
          <a
            href="https://rs.school/courses/reactjs"
            target="_blank"
            rel="noopener noreferrer"
            className="about__course-link"
          >
            <span>RS SCHOOL REACT COURSE</span>
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
      <AuthorPortal />
    </section>
  );
}
