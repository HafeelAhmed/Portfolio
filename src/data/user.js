import { getArticleLink } from "./links";

const INFO = {
	main: {
		title: "Hafeel Ahmed | Gameplay Programmer, Unreal Engine 5",
		name: "Hafeel Ahmed S",
		email: "hafeelahmed06@gmail.com",
		logo: "/Portfolio/logo.png",
		aiPortfolio: "https://hafeelahmed.github.io/AI/",
		resume: "/Portfolio/Hafeel_Ahmed_GameDev_Resume.pdf",
	},

	socials: {
		twitter: "https://twitter.com/",
		github: "https://github.com/HafeelAhmed",
		linkedin: "https://www.linkedin.com/in/hafeel-ahmed-43a611243/",
		instagram: "https://instagram.com/hafeel_ahmed",
		stackoverflow: "https://stackoverflow.com/users/14559506/hafee",
		facebook: "https://facebook.com/hafee.ahmed",
		discord: "https://discord.com/users/762168287605424150",
	},

	homepage: {
		title: "Hafeel Ahmed",
		tagline: "I build gameplay mechanics in Unreal Engine 5.",
		description:
			"I'm a gameplay programmer based in Dubai, UAE. I've worked on game AI, navigation, puzzle mechanics and dev tools.",
		// Projects shown on the homepage, in this order.
		featured: [
			"ares2192",
			"part-of-you",
			"momentum-cube",
			"life-simulator",
			"neat-creatures",
		],
	},

	about: {
		title: "About me",
		lead: "I'm Hafeel, a gameplay programmer and Unreal Engine developer in Dubai, UAE.",
		// Every skill names the projects on this site where you can see it.
		skills: [
			{ name: "Unreal Engine 5", seenIn: ["momentum-cube", "ares2192"] },
			{
				name: "Blueprints",
				seenIn: ["momentum-cube", "ares2192", "part-of-you"],
			},
			{
				name: "C++",
				seenIn: ["life-simulator", "neat-creatures", "grid-evolution"],
			},
			{ name: "Puzzle mechanics", seenIn: ["momentum-cube"] },
			{ name: "Behavior Trees", seenIn: ["dragon-scout"] },
			{ name: "AI Perception", seenIn: ["dragon-scout"] },
			{ name: "Multiplayer replication", seenIn: ["choose-your-side"] },
			{ name: "Unity and C#", seenIn: ["tap-to-boom"] },
			{
				name: "Directing Claude Code",
				seenIn: ["life-simulator", "neat-creatures"],
			},
		],
	},

	// The big ones, in this order. Every other project is a side quest.
	mainProjects: [
		"ares2192",
		"part-of-you",
		"momentum-cube",
		"life-simulator",
		"neat-creatures",
		"grid-evolution",
	],

	/*
	 * Projects.
	 *
	 * A project with a hand-written article in src/data/AllArticles uses the
	 * same slug as that article. Every other project gets its detail page
	 * built from the fields below (see components/projects/projectArticle.jsx).
	 */
	projects: [
		{
			slug: "part-of-you",
			title: "Part of You",
			description:
				"A puzzle-adventure game by Team Sometimes Y, out now on Steam. I'm working on it on contract: maintaining gameplay systems, fixing bugs and building an internal debug menu.",
			tech: "Unreal Engine • Blueprints • Contract",
			engine: "Unreal Engine, Blueprints",
			image: "/Portfolio/images/part-of-you/diner.jpg",
			cover: "/Portfolio/images/part-of-you/cover.jpg",
			link: getArticleLink("part-of-you"),
			type: "Released game",
			role: "Game Developer (Contract), June 2026 to present",
			overview: [
				"You've lost your identity somewhere in the town of Hacksaw Springs. You meet over 100 characters there, and flip, stamp and swap facial features to get it back.",
			],
			contributions: [
				"Extending and maintaining gameplay systems in the game's existing codebase.",
				"Built an internal debug menu for gameplay testing. It can teleport the player, spawn items and skip dialogue.",
				"Finding and fixing gameplay bugs, and reworking existing logic to make systems more reliable.",
				"Testing new features, including edge cases.",
			],
			images: [
				{ src: "/Portfolio/images/part-of-you/stamp.jpg", alt: "The stamp tool held up to a clown lifting a barbell" },
				{ src: "/Portfolio/images/part-of-you/clown-tent.jpg", alt: "A circus tent full of clowns sitting on chairs" },
				{ src: "/Portfolio/images/part-of-you/billboard.jpg", alt: "A hand-drawn election billboard in Hacksaw Springs" },
				{ src: "/Portfolio/images/part-of-you/dialogue.jpg", alt: "A character called Laza Lincoln telling a story" },
			],
			credit: "Game, art and screenshots by Team Sometimes Y. The screenshots are from the game's Steam page.",
			externalLink: {
				label: "Part of You on Steam",
				url: "https://store.steampowered.com/app/1919270/Part_of_You/",
			},
		},
		{
			slug: "ares2192",
			title: "ARES 2192",
			description:
				"Sci-fi racer with a space station hub and races on a terraformed Mars. I worked on its vehicle AI, NPCs and navigation.",
			tech: "Unreal Engine 5 • Blueprints",
			engine: "UE5",
			image: "/Portfolio/images/Ares/AresThumbnail.jpg",
			link: getArticleLink("ares2192"),
		},
		{
			slug: "grid-evolution",
			title: "Grid Evolution",
			description:
				"Artificial-life simulation in C++17 and raylib. Small neural networks learn to forage and survive through mutation and selection.",
			tech: "C++17 • raylib • OpenCL",
			engine: "C++",
			image: "/Portfolio/images/grid-evolution/trained.jpg",
			link: getArticleLink("grid-evolution"),
		},
		{
			slug: "life-simulator",
			title: "Life Simulator",
			description:
				"Creatures with small neural networks learn to eat, fight and survive in a 3D arena.",
			tech: "Unreal Engine 5.8 • C++20 • Neuroevolution",
			engine: "UE5",
			image: "/Portfolio/images/life-simulator/start.jpg",
			link: getArticleLink("life-simulator"),
		},
		{
			slug: "neat-creatures",
			title: "NEAT Creatures",
			description:
				"A sandbox where creature brains grow new neurons as they evolve, in a predator and prey world and a game of hide and seek.",
			tech: "C++17 • NEAT • Dear ImGui",
			engine: "C++",
			image: "/Portfolio/images/neat-creatures/ecosystem.jpg",
			link: getArticleLink("neat-creatures"),
		},
		{
			slug: "dragon-scout",
			title: "Dragon Scout",
			description:
				"An enemy AI prototype built on AI Perception and Behavior Trees. The enemy patrols, spots the player, chases them and attacks.",
			tech: "Unreal Engine 5 • Behavior Trees • AI Perception",
			engine: "UE5",
			image: "/Portfolio/images/projects/dragon-scout.jpg",
			video: "/Portfolio/videos/dragon-scout.mp4",
			link: getArticleLink("dragon-scout"),
			type: "Prototype",
			role: "Gameplay programmer, level designer",
			tools: [
				"Unreal Engine 5",
				"Blueprints",
				"AI Perception",
				"Behavior Trees",
				"Blackboard",
			],
			overview: [
				"A small prototype to practise enemy AI. A humanoid enemy scouts the area, notices the player with AI Perception, chases them and attacks when in range.",
			],
			contributions: [
				"Set up AI Perception (sight) so the enemy can detect and keep track of the player.",
				"Built the Behavior Tree that moves the enemy between scouting, chasing and attacking.",
				"Wrote custom tasks for movement, turning to face the player and triggering attacks.",
			],
			process: [
				"The Blackboard holds the player's last known location and whether the player is currently seen. The Behavior Tree reads those keys to decide which branch runs: scout when nothing is known, chase when the player is seen, attack when close enough.",
				"Most of the time went into tuning perception ranges, the behaviour flow and attack cooldowns until the enemy felt reactive.",
			],
		},
		{
			slug: "choose-your-side",
			title: "Choose Your Side",
			description:
				"A multiplayer prototype where players host or join a session, pick Red or Blue in the lobby and spawn into the match on that team.",
			tech: "Unreal Engine 5 • Online Subsystem • Replication",
			engine: "UE5",
			image: "/Portfolio/images/projects/choose-your-side.jpg",
			video: "/Portfolio/videos/choose-your-side.mp4",
			link: getArticleLink("choose-your-side"),
			type: "Prototype",
			role: "Gameplay programmer",
			tools: [
				"Unreal Engine 5",
				"Blueprints",
				"Online Subsystem",
				"Replication",
			],
			overview: [
				"A prototype of the basic multiplayer flow. Players create or join a session, choose a team in the lobby and start the match, and every client agrees on who is on which side.",
			],
			contributions: [
				"Hosting and joining sessions through the Online Subsystem.",
				"Lobby UI for picking Red or Blue and marking yourself ready.",
				"Replicating each player's team so all clients see the same assignments.",
				"Moving everyone from the lobby into the match with their team intact.",
			],
			process: [
				"Each player's team is a replicated variable. The GameMode, PlayerState and GameState manage the assignments between them, from the lobby through to the start of the match.",
			],
		},
		{
			slug: "momentum-cube",
			title: "Momentum Cube",
			description:
				"A puzzle game about a red cube, some lasers and a few platforms that don't have your best interests at heart. Five levels, built entirely in Blueprints.",
			tech: "Unreal Engine 5 • Blueprints",
			engine: "UE5",
			image: "/Portfolio/images/projects/momentum-cube.jpg",
			link: getArticleLink("momentum-cube"),
		},
		{
			slug: "escape-protocol",
			title: "Escape Protocol",
			description:
				"A small game inspired by Among Us. You flip switches and complete tasks.",
			tech: "Unreal Engine 5",
			engine: "UE5",
			image: "/Portfolio/images/projects/escape-protocol.jpg",
			video: "/Portfolio/videos/escape-protocol.mp4",
			link: getArticleLink("escape-protocol"),
			type: "Game",
			overview: [
				"You flip switches and complete tasks. Finishing one brings up the next.",
			],
		},
		{
			slug: "hide-as-prop",
			title: "Hide as Prop",
			description:
				"A prop-hunt style prototype. You turn into objects around you to hide, and drop decoy copies of yourself to fool the enemy.",
			tech: "Unreal Engine 5 • Blueprints",
			engine: "UE5",
			image: "/Portfolio/images/projects/hide-as-prop.jpg",
			video: "/Portfolio/videos/hide-as-prop.mp4",
			link: getArticleLink("hide-as-prop"),
			type: "Prototype",
			role: "Gameplay programmer, level designer",
			tools: ["Unreal Engine 5", "Blueprints"],
			overview: [
				"A prototype of a stealth idea where the player can copy the shape of nearby objects to blend in and spawn decoys of themselves.",
			],
			contributions: [
				"Transforming into a nearby object by swapping the player's mesh and collision.",
				"Spawning decoy copies of the player.",
				"A basic enemy that reacts to both the player and the decoys.",
			],
			process: [
				"The player looks for objects within range, then copies the target's mesh and collision onto itself. Decoys use the same setup, so the enemy's detection treats them like the real player.",
			],
		},
		{
			slug: "endless-cube-runner",
			title: "Endless Cube Runner",
			description:
				"An endless runner in Unreal Engine 5, with static and moving obstacles.",
			tech: "Unreal Engine 5",
			engine: "UE5",
			image: "/Portfolio/images/projects/endless-cube-runner.jpg",
			video: "/Portfolio/videos/endless-cube-runner.mp4",
			link: getArticleLink("endless-cube-runner"),
			type: "Game",
			overview: [
				"My first Unity project came from tutorials. I then made my own endless version in Unreal Engine 5. Some obstacles stay put. Others move.",
			],
		},
		{
			slug: "tap-to-boom",
			title: "Tap to Boom",
			description:
				"A 2D arcade game in Unity. Bombs fall and you tap them before they land, and three misses end the game.",
			tech: "Unity • C#",
			engine: "Unity",
			image: "/Portfolio/images/projects/tap-to-boom.jpg",
			video: "/Portfolio/videos/tap-to-boom.mp4",
			link: getArticleLink("tap-to-boom"),
			type: "Game",
			role: "Gameplay programmer",
			tools: ["Unity", "C#"],
			overview: [
				"A short 2D game. Bombs drop from the top of the screen and you tap them before they hit the ground. Every bomb that lands costs one of your three hearts.",
			],
			contributions: [
				"Bomb spawning at random positions and falling movement.",
				"Tap input that destroys the bomb under your finger.",
				"Hearts, game over, and the overall game loop.",
			],
			process: [
				"Taps are checked with a raycast against the bombs' colliders. Most of the tuning was spawn rate and fall speed, plus some small effects and sounds so that hitting a bomb feels satisfying.",
			],
		},
	],

	articles: {
		title: "Project write-ups",
		description: "Longer notes on projects I've worked on.",
	},
};

export default INFO;
