import React from "react";
import { Link } from "react-router-dom";

import Layout from "../components/common/layout";
import Seo from "../components/common/seo";

const Notfound = () => (
	<Layout>
		<Seo
			title="Page not found"
			description="This page does not exist."
			path="/Portfolio/404"
			noindex
		/>
		<div className="wrap page">
			<h1>You fell off the map</h1>
			<p className="page-lead">
				There's no page at this address. It happens to the best cubes.
			</p>
			<p style={{ marginTop: 36 }}>
				<Link className="plate" to="/Portfolio">
					Respawn at the home page
				</Link>
			</p>
		</div>
	</Layout>
);

export default Notfound;
