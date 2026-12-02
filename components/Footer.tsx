import { footer } from "@/content/links";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-bottom">
        <p>{footer.rights}</p>
        <div className="footer-founders">
          <p>
            {footer.founder.label} <span>{footer.founder.name}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
