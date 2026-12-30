import React from "react";

import Project from "./project";
import INFO from "../../data/user";

import "./styles/project.css";

// Shows the projects with these slugs, in the given order.
const AllProjects = ({ slugs, small }) => (
	<ul className={small ? "levels levels-small" : "levels"}>
		{slugs.map((slug) => (
			<li key={slug}>
				<Project {...INFO.projects.find((p) => p.slug === slug)} />
			</li>
		))}
	</ul>
);

export default AllProjects;
