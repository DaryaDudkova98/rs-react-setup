import './Footer.css';
import rsSchoolLogo from '../assets/images/rs_school_js.png';
import GithubIcon from '../assets/images/github.svg?react';
import DiscordIcon from '../assets/images/discord.svg?react';

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <a
          href="https://rs.school/courses/reactjs"
          target="_blank"
          rel="noopener noreferrer"
          className="footer-logo"
        >
          <img src={rsSchoolLogo} className="icon-rsschool" alt="logo rsSchool" />
        </a>

        <p className="footer-copy">
          <span className="footer-copy__symbol">&copy;</span> 2027 GitHub explorer
        </p>

        <div className="link-socials">
          <div className="link-socials__gitHub">
            <GithubIcon className="icon-gitHub" width={24} height={24} aria-hidden="true" />
            <a href="https://github.com/DaryaDudkova98" target="_blank" rel="noopener noreferrer">
              DaryaDudkova98
            </a>
          </div>
          <div className="link-socials__discord">
            <DiscordIcon className="icon-discord" width={24} height={24} aria-hidden="true" />
            <a href="https://discord.com/" target="_blank" rel="noopener noreferrer">
              DaryaDudkova
              <span className="footer-copy__symbol">(</span>
              DaryaDudkova98
              <span className="footer-copy__symbol">)</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
