import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";

import NavBar from "./navBar";
import Footer from "./footer";

// The frame every page shares: skip link, navbar, main content, footer.
const Layout = ({ active, children }) => {
	const { pathname } = useLocation();

	useEffect(() => {
		window.scrollTo(0, 0);
	}, [pathname]);

	return (
		<>
			<a className="skip-link" href="#main">
				Skip to content
			</a>
			<NavBar active={active} />
			<main id="main" tabIndex={-1}>
				{children}
			</main>
			<Footer />
		</>
	);
};

export default Layout;
