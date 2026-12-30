import React from "react";
import { Link } from "react-router-dom";

import Layout from "../components/common/layout";
import Seo from "../components/common/seo";
import AllProjects from "../components/projects/allProjects";

import INFO from "../data/user";
import SEO from "../data/seo";

const sideQuests = INFO.projects
	.map((project) => project.slug)
	.filter((slug) => !INFO.mainProjects.includes(slug));

const Projects = () => {
	const currentSEO = SEO.find((item) => item.page === "projects");

	return (
		<Layout active="projects">
			<Seo {...currentSEO} />

			<div className="wrap page">
				<h1>Projects</h1>
				<p className="page-lead">
					Pick a level. Most of the main ones have full{" "}
					<Link to="/Portfolio/articles">write-ups</Link>. The side
					quests are short.
				</p>

				<h2 className="section-title">Main levels</h2>
				<AllProjects slugs={INFO.mainProjects} />

				<h2 className="section-title">
					Side quests: small games and prototypes
				</h2>
				<AllProjects slugs={sideQuests} small />
			</div>
		</Layout>
	);
};

export default Projects;
