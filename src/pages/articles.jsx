import React from "react";
import { Link } from "react-router-dom";

import Layout from "../components/common/layout";
import Seo from "../components/common/seo";

import INFO from "../data/user";
import SEO from "../data/seo";
import myArticles from "../data/articles";
import { getArticleLink } from "../data/links";

import "./styles/articles.css";

const Articles = () => {
	const currentSEO = SEO.find((item) => item.page === "articles");

	return (
		<Layout>
			<Seo {...currentSEO} />

			<div className="wrap page">
				<h1>{INFO.articles.title}</h1>
				<p className="page-lead">{INFO.articles.description}</p>

				<ul className="write-ups">
					{myArticles.map((article) => {
						const { slug, meta, title, description } = article();
						return (
							<li key={slug}>
								<Link
									className="write-up slab"
									to={getArticleLink(slug)}
								>
									<h2>{title}</h2>
									<p>{description}</p>
									<p className="write-up-meta">{meta}</p>
								</Link>
							</li>
						);
					})}
				</ul>
			</div>
		</Layout>
	);
};

export default Articles;
