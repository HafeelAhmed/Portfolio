import React from "react";

import Layout from "../components/common/layout";
import Seo from "../components/common/seo";
import Socials from "../components/about/socials";

import SEO from "../data/seo";

const Contact = () => {
	const currentSEO = SEO.find((item) => item.page === "contact");

	return (
		<Layout active="contact">
			<Seo {...currentSEO} />

			<div className="wrap page">
				<h1>Contact</h1>
				<p className="page-lead">
					I'm looking for a paid game development role: remote,
					hybrid or on-site. I'm based in Dubai, UAE. Email is the
					quickest way to reach me.
				</p>
				<div style={{ marginTop: 36 }}>
					<Socials />
				</div>
			</div>
		</Layout>
	);
};

export default Contact;
