import React from "react";
import { Link } from "react-router-dom";

const Project = ({ image, cover = image, title, description, tech, link }) => (
	<Link to={link} className="level slab">
		<img src={cover} alt="" loading="lazy" />
		<div className="level-info">
			<h3>{title}</h3>
			<p>{description}</p>
			<p className="level-tech">{tech}</p>
		</div>
	</Link>
);

export default Project;
