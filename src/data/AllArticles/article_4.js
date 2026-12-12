import React from "react";

export function article_4() {
	return {
		slug: "neat-creatures",

		meta: "Personal project · C++ prototype",

		title: "NEAT Creatures",

		description:
			"A C++ sandbox for neuroevolution: creatures whose brains grow through NEAT, in a predator and prey ecosystem and a two-agent hide-and-seek game.",

		keywords: [
			"C++17",
			"NEAT",
			"rtNEAT",
			"Neuroevolution",
			"Co-evolution",
			"Dear ImGui",
		],

		body: (
			<div className="article-content">
				<div className="article-intro">
					<p className="article-lead">
						The main goal of this project is to explore the
						neuroevolution of creatures. With NEAT, a brain doesn't
						start with a fixed shape. Every network starts as
						inputs wired straight to outputs, and evolution adds
						neurons and connections only when they pay off. I
						wanted to watch that happen live, so every part of the
						algorithm has its own view on screen.
					</p>

					<div className="project-tech-stack">
						<span className="tech-badge">C++17</span>
						<span className="tech-badge">NEAT / rtNEAT</span>
						<span className="tech-badge">Dear ImGui</span>
						<span className="tech-badge">ImPlot</span>
						<span className="tech-badge">OpenGL 3</span>
					</div>
				</div>

				<p className="article-note">
					Still in progress. This is a prototype, so there's no
					GitHub link yet. The plan is to bring the evolved
					creatures into Unreal Engine 5 once the experiments here
					give reliable results.
				</p>

				<figure className="article-figure article-figure-large">
					<video
						src="/Portfolio/videos/neat-creatures.mp4"
						poster="/Portfolio/images/neat-creatures/ecosystem.jpg"
						autoPlay
						muted
						loop
						playsInline
						controls
					/>
					<figcaption>
						The ecosystem after 300,000 ticks, with the best prey's
						brain lighting up as it runs, then one hide-and-seek
						match between the latest champions.
					</figcaption>
				</figure>

				<div className="project-info-grid">
					<div className="project-info-card">
						<span>Language</span>
						<strong>C++17</strong>
					</div>
					<div className="project-info-card">
						<span>Algorithm</span>
						<strong>NEAT, rtNEAT</strong>
					</div>
					<div className="project-info-card">
						<span>UI</span>
						<strong>Dear ImGui + ImPlot</strong>
					</div>
					<div className="project-info-card">
						<span>Status</span>
						<strong>In progress</strong>
					</div>
				</div>

				<section className="article-section">
					<h2>Why NEAT</h2>

					<p>
						In my earlier simulations, Grid Evolution and Life
						Simulator, the brain had a fixed shape and evolution
						only changed the weights. NEAT (NeuroEvolution of
						Augmenting Topologies) also evolves the shape. It
						tracks each new connection with an innovation number so
						that two different networks can still be crossed, and
						it groups similar networks into species so a new idea
						gets time to improve before it has to compete with
						everyone else.
					</p>

					<p>
						I built the NEAT core first and checked it on XOR, the
						standard test from the original paper. It solves 100
						runs out of 100, in 43.5 generations on average. After
						that came a deceptive maze with novelty search and a
						HyperNEAT experiment. The ecosystem and hide and seek
						are the two I like watching most.
					</p>
				</section>

				<section className="article-section">
					<h2>The ecosystem</h2>

					<p>
						Prey (circles) look for food, and predators (red
						triangles) hunt the prey. Both teams evolve with
						rtNEAT, the real-time version of NEAT: there are no
						generations. Every few ticks the worst creature is
						removed and replaced by the child of two good parents,
						so the world never stops and you can watch the
						population change.
					</p>

					<p>
						Each creature sees food, hunters and walls in five
						directions in front of it, and its brain outputs a turn
						and a speed. The network may contain loop links, which
						give it a little memory. Both teams evolve at once, so
						better predators push the prey to improve, and the
						other way round. After 100,000
						ticks, prey that share the world with predators have
						about 12 hidden neurons on average. Without predators
						they stop at about 5.
					</p>
				</section>

				<figure className="article-figure">
					<img
						src="/Portfolio/images/neat-creatures/ecosystem.jpg"
						alt="The ecosystem with the best prey's genome on the right"
					/>
					<figcaption>
						Tick 313,000. The selected prey has 32 hidden neurons
						and 134 connections. Node brightness is its live
						activation. Below: species over time, mean brain size
						and fitness for both teams.
					</figcaption>
				</figure>

				<section className="article-section">
					<h2>Hide and seek</h2>

					<p>
						This is a much smaller version of OpenAI's hide and
						seek. A hider and a seeker share an arena with four
						half-closed rooms. The seeker is frozen for the first
						100 ticks while the hider finds a spot, then it scores
						for every tick it can see the hider. Both use the same
						sensors: five wall rays and five slices of their field
						of view for the opponent.
					</p>

					<p>
						When two populations evolve against each other, they
						can go round in circles, with
						hiders learning a trick, seekers beating it, and
						hiders switching back to an old trick the seekers have
						forgotten. To prevent this, every generation's champion
						goes into a hall of fame, and each brain is also tested
						against a few older champions. Over 300 generations
						both teams grow from 0 to between 11 and 16 hidden neurons.
					</p>
				</section>

				<figure className="article-figure">
					<img
						src="/Portfolio/images/neat-creatures/hide-and-seek.jpg"
						alt="Hide and seek replay with the seeker's view cone and the hider's brain"
					/>
					<figcaption>
						Generation 284. The seeker (red) has come round the
						centre box and found the hider (green). The yellow line
						means "seen this tick". The chart shows the best and
						mean score of both teams per generation.
					</figcaption>
				</figure>

				<section className="article-section">
					<h2>What I'm working on next</h2>

					<p>
						Progress in hide and seek is real but noisy: seekers
						got better than the first champions in 2 of 3 runs,
						hiders in 1 of 3. Next I want to make it reliable with
						more matches per brain and a softer score for the
						seeker, then try teams of two and boxes the hider can
						push.
					</p>
				</section>

				<section className="article-section article-section-last">
					<h2>Going to Unreal Engine 5</h2>

					<p>
						The NEAT core uses only standard C++, with no
						exceptions, RTTI or globals, so it can compile inside
						an Unreal module as it is. The plan is to train here,
						where thousands of matches run in seconds, and run the
						evolved brains in UE5. A brain saves to a small text
						file, and on the Unreal side the sensors are rebuilt
						with line traces that give the same numbers the network
						learned on.
					</p>
				</section>
			</div>
		),
	};
}

export default article_4;
