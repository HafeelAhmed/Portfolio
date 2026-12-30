import React from "react";
import { Link } from "react-router-dom";

import INFO from "../../data/user";

import "./styles/navBar.css";

const LINKS = [
	{ id: "home", to: "/Portfolio", label: "Home" },
	{ id: "about", to: "/Portfolio/about", label: "About" },
	{ id: "projects", to: "/Portfolio/projects", label: "Projects" },
	{ id: "contact", to: "/Portfolio/contact", label: "Contact" },
];

const NavBar = ({ active }) => (
	<header className="hud">
		<div className="hud-inner">
			<Link to="/Portfolio" className="hud-player">
				<img src={INFO.main.logo} alt="" width="36" height="36" />
				<span>Hafeel Ahmed</span>
			</Link>

			<nav className="hud-nav" aria-label="Main">
				{LINKS.map(({ id, to, label }) => (
					<Link
						key={id}
						to={to}
						className="hud-link"
						aria-current={active === id ? "page" : undefined}
					>
						{label}
					</Link>
				))}
			</nav>

			<a className="borg" href={INFO.main.aiPortfolio}>
				<span className="borg-eye" aria-hidden="true" />
				<span className="borg-text" data-text="AI Portfolio">
					AI Portfolio
				</span>
			</a>
		</div>
	</header>
);

export default NavBar;
