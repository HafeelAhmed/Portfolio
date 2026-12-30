// Title, description and URL path for each top-level page.
// Article pages take theirs from the article or project data.
const SEO = [
	{
		page: "home",
		path: "/Portfolio",
		// Empty title: the homepage uses INFO.main.title as is.
		title: "",
		description:
			"Hafeel Ahmed is a gameplay programmer and Unreal Engine 5 developer based in Dubai, UAE. He is currently working on AI and navigation for ARES 2192 at Tenderizer Games.",
		keywords: [
			"Hafeel Ahmed",
			"Gameplay Programmer",
			"Unreal Engine developer",
			"Unreal Engine 5",
			"Blueprints",
			"Game Developer Dubai",
			"Game Developer UAE",
		],
	},

	{
		page: "about",
		path: "/Portfolio/about",
		title: "About",
		description:
			"About Hafeel Ahmed, a gameplay programmer and Unreal Engine developer in Dubai, UAE, with a little over three years of building games in Unreal Engine 5.",
		keywords: [
			"Hafeel Ahmed",
			"Gameplay Programmer",
			"Unreal Engine developer UAE",
			"Unreal Engine 5",
			"Blueprints",
		],
	},

	{
		page: "articles",
		path: "/Portfolio/articles",
		title: "Project write-ups",
		description: "Write-ups of game and simulation projects by Hafeel Ahmed.",
		keywords: ["Hafeel Ahmed", "Game Development", "Unreal Engine 5"],
	},

	{
		page: "projects",
		path: "/Portfolio/projects",
		title: "Projects",
		description:
			"Games, prototypes and artificial-life simulations by Hafeel Ahmed, a gameplay programmer in Dubai, UAE, mostly built in Unreal Engine 5.",
		keywords: [
			"Hafeel Ahmed",
			"Game Projects",
			"Unreal Engine 5",
			"Blueprints",
		],
	},

	{
		page: "contact",
		path: "/Portfolio/contact",
		title: "Contact",
		description:
			"Contact Hafeel Ahmed, gameplay programmer and Unreal Engine developer based in Dubai, UAE.",
		keywords: ["Hafeel Ahmed", "Contact", "Game Developer"],
	},
];

export default SEO;
