import React from "react";
import { Link } from "react-router-dom";

import "./styles/footer.css";

const Footer = () => (
	<footer className="footer">
		<div className="wrap footer-inner">
			<nav className="footer-links" aria-label="Footer">
				<Link to="/Portfolio">Home</Link>
				<Link to="/Portfolio/about">About</Link>
				<Link to="/Portfolio/projects">Projects</Link>
				<Link to="/Portfolio/articles">Write-ups</Link>
				<Link to="/Portfolio/contact">Contact</Link>
			</nav>
			<p>© 2026 Hafeel Ahmed · Dubai, UAE</p>
			<p className="footer-credits">
				Fonts: <a href="https://github.com/googlefonts/rubik">Rubik</a> and{" "}
				<a href="https://github.com/JetBrains/JetBrainsMono">
					JetBrains Mono
				</a>{" "}
				(SIL OFL 1.1). Icons:{" "}
				<a href="https://fontawesome.com/license/free">
					Font Awesome Free
				</a>{" "}
				(CC BY 4.0). The level artwork on the home page is an
				illustration drawn for this site.
			</p>
		</div>
	</footer>
);

export default Footer;
