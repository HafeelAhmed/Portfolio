import React from "react";
import { Link } from "react-router-dom";

import Layout from "../components/common/layout";
import Seo, { personJsonLd } from "../components/common/seo";
import Socials from "../components/about/socials";

import INFO from "../data/user";
import SEO from "../data/seo";
import { getArticleLink } from "../data/links";

import "./styles/about.css";

const titleOf = (slug) => INFO.projects.find((p) => p.slug === slug).title;

const About = () => {
	const currentSEO = SEO.find((item) => item.page === "about");

	return (
		<Layout active="about">
			<Seo {...currentSEO} jsonLd={personJsonLd} />

			<div className="wrap page">
				<div className="profile">
					<div className="profile-text">
						<h1>{INFO.about.title}</h1>
						<p className="page-lead">{INFO.about.lead}</p>

						<p>
							Software always felt like a black box to me, and I
							wanted to make one of those unknown things myself.
							"Hello World" didn't excite me. My first if/else
							calculator gave me goosebumps, because it did
							something with what I typed. That's the spark that
							led me to games.
						</p>
						<p>
							I've spent a little over three years building games
							in Unreal Engine 5. Until September
							2026 I worked at Tenderizer Games on ARES 2192, a
							sci-fi racer. I worked on its AI and navigation,
							which covered vehicle AI, car pathfinding, NPC
							behaviour and a Buddy AI companion. I also made the
							space station hub easier to find your way around.
						</p>
						<p>
							If something can be explained with logic, I pick it
							up quickly. I block mechanics out with basic shapes
							first and lean on print statements to see what each
							part is doing. When something breaks, I go back
							through the logs until I find where it started. My
							favourite moments are when a thing works on the first
							try, or when a bug is funny enough to become a
							feature.
						</p>
						<p>
							I can also make 3D models from references. Colour and
							visual design are not my strengths.
						</p>
						<p>
							I have a B.Tech in Computer Science and Engineering,
							specialised in AI and Machine Learning. Outside of
							work I read manhwa, and I like reading about physics,
							jet engines and science fiction.
						</p>
						<p>
							<strong>
								I'm looking for a paid game development role, and
								I'm open to remote, hybrid or on-site.
							</strong>
						</p>
					</div>

					<img
						className="profile-photo"
						src="/Portfolio/DP.png"
						alt="Hafeel Ahmed"
						width="498"
						height="497"
					/>
				</div>

				<h2 className="section-title">Inventory</h2>
				<p>What I carry, and the projects where you can see it used.</p>
				<ul className="inventory">
					{INFO.about.skills.map(({ name, seenIn }) => (
						<li key={name} className="slab">
							<h3>{name}</h3>
							<p>
								{seenIn.map((slug, i) => (
									<React.Fragment key={slug}>
										{i > 0 && ", "}
										<Link to={getArticleLink(slug)}>
											{titleOf(slug)}
										</Link>
									</React.Fragment>
								))}
							</p>
						</li>
					))}
				</ul>

				<h2 className="section-title">Get in touch</h2>
				<Socials />
			</div>
		</Layout>
	);
};

export default About;
