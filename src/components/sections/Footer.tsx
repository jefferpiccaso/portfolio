import { PROFILE } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-in">
        <p>
          © {new Date().getFullYear()} {PROFILE.name}
        </p>
        <a href="#top" className="footer-top">
          Back to top ↑
        </a>
        <p>Built with Next.js</p>
      </div>
    </footer>
  );
}
