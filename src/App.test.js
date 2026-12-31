import fs from "fs";
import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";

import App from "./App";
import INFO from "./data/user";

beforeAll(() => {
	window.scrollTo = () => {};
	window.matchMedia = () => ({ matches: true });
});

const textAt = (path) =>
	render(
		<MemoryRouter initialEntries={[path]}>
			<App />
		</MemoryRouter>,
	).container.textContent;

test.each(["", "/about", "/projects", "/articles", "/contact"])(
	"page %s renders",
	(path) => {
		expect(textAt(`/Portfolio${path}`)).not.toContain("fell off the map");
	},
);

test.each(INFO.projects.map((p) => p.slug))("project %s renders", (slug) => {
	expect(textAt(`/Portfolio/article/${slug}`)).not.toContain(
		"fell off the map",
	);
});

test.each(["", "/about", "/contact"])("page %s has the resume download", (path) => {
	const { container } = render(
		<MemoryRouter initialEntries={[`/Portfolio${path}`]}>
			<App />
		</MemoryRouter>,
	);
	const link = container.querySelector("a[download]");
	expect(link.textContent).toContain("Download resume");
	expect(fs.existsSync(link.getAttribute("href").replace("/Portfolio", "public"))).toBe(true);
});

test.each(["life-simulator", "neat-creatures"])(
	"%s credits Claude Code",
	(slug) => {
		expect(textAt(`/Portfolio/article/${slug}`)).toContain(
			"Claude Code wrote the code, working under my direction",
		);
	},
);

test("Grid Evolution credits AI", () => {
	expect(textAt("/Portfolio/article/grid-evolution")).toContain(
		"AI wrote the code, working under my direction",
	);
});

test("Part of You credits its studio", () => {
	expect(textAt("/Portfolio/article/part-of-you")).toContain(
		"Game, art and screenshots by Team Sometimes Y",
	);
});

test.each(["momentum-cube", "ares2192", "part-of-you"])(
	"%s is Blueprints only and never claims C++",
	(slug) => {
		const text = textAt(`/Portfolio/article/${slug}`);
		expect(text).toContain("Blueprints");
		expect(text).not.toContain("C++");
	},
);
