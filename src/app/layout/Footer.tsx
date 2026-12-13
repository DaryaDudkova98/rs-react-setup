import "./footer.css";
import rsSchoolLogo from "../../shared/assets/img/rs_school_js.png";
import githubIcon from "../../shared/assets/img/github.svg";
import discordIcon from "../../shared/assets/img/discord.svg";

export function Footer() {
  return (
    <footer className="footer">
      <a
        href="https://rs.school/courses/reactjs"
        target="_blank"
        rel="noopener noreferrer"
      >
        <img src={rsSchoolLogo} className="icon-rsschool" alt="logo rsSchool" />
      </a>
      <p>© 2026 WEATHER DESK</p>
      <div className="link-socials">
        <div className="link-socials__gitHub">
          <img src={githubIcon} className="icon-gitHub" alt="icon gitHub" />
          <a
            href="https://github.com/DaryaDudkova98"
            target="_blank"
            rel="noopener noreferrer"
          >
            DaryaDudkova98
          </a>
        </div>
        <div className="link-socials__discord">
          <img src={discordIcon} className="icon-discord" alt="icon discord" />
          <a
            href="https://discord.com/DaryaDudkova(DaryaDudkova98)"
            target="_blank"
            rel="noopener noreferrer"
          >
            DaryaDudkova(DaryaDudkova98)
          </a>
        </div>
      </div>
    </footer>
  );
}
