import React from "react";
import { Link } from "react-router-dom";

import Layout from "../components/common/layout";
import Seo, { personJsonLd } from "../components/common/seo";
import BlockoutScene from "../components/homepage/blockoutScene";
import AllProjects from "../components/projects/allProjects";

import INFO from "../data/user";
import SEO from "../data/seo";

import "./styles/homepage.css";

const MENU = [
	{ to: "/Portfolio/projects", label: "Projects", hint: "Pick a level" },
	{ to: "/Portfolio/about", label: "About", hint: "Player profile" },
	{ to: "/Portfolio/contact", label: "Contact", hint: "Say hello" },
];

const Homepage = () => {
	const currentSEO = SEO.find((item) => item.page === "home");

	return (
		<Layout active="home">
			<Seo {...currentSEO} jsonLd={personJsonLd} />

			<section className="hero wrap">
				<div className="hero-text">
					<h1>{INFO.homepage.title}</h1>
					<p className="hero-tagline">{INFO.homepage.tagline}</p>
					<p className="hero-status">{INFO.homepage.description}</p>
				</div>

				<nav className="menu" aria-label="Start menu">
					{MENU.map(({ to, label, hint }) => (
						<Link key={to} to={to} className="menu-item">
							<span className="menu-label">{label}</span>
							<span className="menu-hint">{hint}</span>
						</Link>
					))}
					<a href={INFO.main.resume} className="menu-item" download>
						<span className="menu-label">Download resume</span>
						<span className="menu-hint">PDF</span>
					</a>
				</nav>

				<div className="hero-scene">
					<BlockoutScene />
				</div>
			</section>

			<div className="wrap page">
				<h2 className="section-title">Start with these</h2>
				<AllProjects slugs={INFO.homepage.featured} />

				<h2 className="section-title">Where I've worked</h2>
				<div className="job slab">
					<img
						src="/Portfolio/images/part-of-you/icon.jpg"
						alt=""
						width="72"
						height="72"
						loading="lazy"
					/>
					<div>
						<h3>Part of You</h3>
						<p>Game Developer (Contract), June 2026 to present</p>
					</div>
				</div>
				<div className="job slab">
					<img
						src="/Portfolio/TenderizerGames.jpg"
						alt=""
						width="72"
						height="72"
						loading="lazy"
					/>
					<div>
						<h3>Tenderizer Games</h3>
						<p>Game Developer, January 2026 to September 2026</p>
					</div>
				</div>
			</div>
		</Layout>
	);
};

export default Homepage;
