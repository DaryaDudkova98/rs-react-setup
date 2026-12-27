import './footer.css';
import { RsSchoolIcon } from './icons/RsSchoolIcon';
import { GithubIcon } from './icons/GithubIcon';
import { DiscordIcon } from './icons/DiscordIcon';

export function Footer() {
  return (
    <footer className="footer">
      <a href="https://rs.school/courses/reactjs" target="_blank" rel="noopener noreferrer">
        <RsSchoolIcon />
      </a>
      <p className="copyright">© 2026 RICK&MORTY</p>
      <div className="link-socials">
        <div className="link-socials__gitHub">
          <a href="https://github.com/DaryaDudkova98" target="_blank" rel="noopener noreferrer">
            <GithubIcon />
            DaryaDudkova98
          </a>
        </div>
        <div className="link-socials__discord">
          <a
            href="https://discord.com/DaryaDudkova(DaryaDudkova98)"
            target="_blank"
            rel="noopener noreferrer"
          >
            <DiscordIcon />
            DaryaDudkova(DaryaDudkova98)
          </a>
        </div>
      </div>
    </footer>
  );
}
