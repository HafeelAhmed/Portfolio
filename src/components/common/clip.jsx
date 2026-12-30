import React, { useEffect, useRef } from "react";

// A muted, looping gameplay clip. It loads and plays only while on screen, and
// never starts by itself for people who asked for reduced motion.
const Clip = (props) => {
	const ref = useRef(null);

	useEffect(() => {
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
			return undefined;
		}
		const observer = new IntersectionObserver(
			([entry]) => {
				if (entry.isIntersecting) {
					// Rejected when the browser blocks autoplay; the controls still work.
					entry.target.play().catch(() => {});
				} else {
					entry.target.pause();
				}
			},
			{ threshold: 0.25 },
		);
		observer.observe(ref.current);
		return () => observer.disconnect();
	}, []);

	return (
		// eslint-disable-next-line jsx-a11y/media-has-caption
		<video ref={ref} preload="none" muted loop playsInline controls {...props} />
	);
};

export default Clip;
