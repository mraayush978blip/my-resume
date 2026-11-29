import { profile } from '../data';
import { GitHubIcon, LinkedInIcon } from './Icons';
import Clock from './Clock';

export default function Footer() {
  return (
    <footer className="border-t border-rule px-4 py-8 sm:px-8">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="label text-muted">© {new Date().getFullYear()} Aayush Sharma · designed & built in Indore</p>
        <div className="flex items-center gap-5">
          <Clock className="label text-muted" />
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="text-ink-2 hover:text-accent">
            <GitHubIcon />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="text-ink-2 hover:text-accent">
            <LinkedInIcon />
          </a>
        </div>
      </div>
    </footer>
  );
}
