import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faDownload, faEnvelope } from "@fortawesome/free-solid-svg-icons";
import {
	faDiscord,
	faLinkedin,
} from "@fortawesome/free-brands-svg-icons";

import INFO from "../../data/user";

const Socials = () => (
	<div className="plate-row">
		<a className="plate" href={`mailto:${INFO.main.email}`}>
			<FontAwesomeIcon icon={faEnvelope} />
			{INFO.main.email}
		</a>
		<a
			className="plate"
			href={INFO.socials.linkedin}
			target="_blank"
			rel="noreferrer"
		>
			<FontAwesomeIcon icon={faLinkedin} />
			LinkedIn
		</a>
		<a
			className="plate"
			href={INFO.socials.discord}
			target="_blank"
			rel="noreferrer"
		>
			<FontAwesomeIcon icon={faDiscord} />
			Discord
		</a>
		<a className="plate" href={INFO.main.resume} download>
			<FontAwesomeIcon icon={faDownload} />
			Download resume
		</a>
	</div>
);

export default Socials;
