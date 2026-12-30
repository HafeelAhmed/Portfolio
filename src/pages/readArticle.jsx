import React from "react";
import { Link, useParams } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";

import Layout from "../components/common/layout";
import Seo from "../components/common/seo";
import Notfound from "./404";

import INFO from "../data/user";
import myArticles from "../data/articles";
import { projectToArticle } from "../components/projects/projectArticle";

import "./styles/article-content.css";

const ReadArticle = () => {
	const { slug } = useParams();

	// A hand-written article wins; otherwise build the page from the
	// project's data in user.js.
	const customArticle = myArticles.find(
		(article) => article().slug === slug,
	);
	const project = INFO.projects.find((p) => p.slug === slug);

	if (!customArticle && !project) {
		return <Notfound />;
	}

	const articleData = customArticle
		? customArticle()
		: projectToArticle(project);

	return (
		<Layout>
			<Seo
				title={articleData.title}
				description={articleData.description}
				path={`/Portfolio/article/${slug}`}
				image={project?.image}
				type="article"
				keywords={articleData.keywords}
			/>

			<article className="wrap page article">
				<Link className="article-back" to="/Portfolio/projects">
					<FontAwesomeIcon icon={faArrowLeft} /> All projects
				</Link>
				<h1>{articleData.title}</h1>
				{articleData.meta && (
					<p className="article-meta">{articleData.meta}</p>
				)}
				{articleData.body}
			</article>
		</Layout>
	);
};

export default ReadArticle;
