import React from "react";
import { Link } from "react-router-dom";

import Clip from "../../components/common/clip";
import Summary from "../../components/projects/summary";
import { BrainGrowth, Diagram, Flow } from "../../components/projects/diagrams";
import { getArticleLink } from "../links";

export function article_4() {
	return {
		slug: "neat-creatures",

		meta: "Personal project · C++ prototype",

		title: "NEAT Creatures",

		description:
			"A sandbox for creatures whose brains grow as they evolve, in a predator and prey world and a game of hide and seek.",

		keywords: [
			"C++17",
			"NEAT",
			"rtNEAT",
			"Neuroevolution",
			"Co-evolution",
			"Dear ImGui",
			"Claude Code",
		],

		body: (
			<div className="article-content">
				<Summary
					rows={[
						[
							"What it is",
							"A sandbox for watching brains grow. Evolution adds neurons and links to creatures that hunt, forage and play hide and seek.",
						],
						[
							"My role",
							"Concept and direction.",
						],
						[
							"Tools",
							"C++17, NEAT and rtNEAT, Dear ImGui, ImPlot, OpenGL 3, Claude Code.",
						],
						[
							"Result",
							"A working prototype. Hunted prey grew brains with about 12 hidden neurons, against about 5 without predators. Hide and seek improves, but not reliably yet.",
						],
					]}
				/>

				<p className="article-note">
					Still in progress, so there's no GitHub link yet. The plan is
					to bring the evolved creatures into Unreal Engine 5 once the
					experiments here give reliable results.
				</p>

				<figure className="article-figure">
					<Clip
						src="/Portfolio/videos/neat-creatures.mp4"
						poster="/Portfolio/images/neat-creatures/ecosystem.jpg"
					/>
					<figcaption>
						The ecosystem after 300,000 ticks, with the best prey's
						brain lighting up as it runs, then one hide-and-seek
						match between the latest champions.
					</figcaption>
				</figure>

				<section className="article-section">
					<h2>The idea</h2>
					<p>
						In Grid Evolution and{" "}
						<Link to={getArticleLink("life-simulator")}>
							Life Simulator
						</Link>
						, a brain has a fixed shape and evolution only tunes its
						weights. NEAT (NeuroEvolution of Augmenting Topologies)
						evolves the shape too. Every brain starts as inputs wired
						straight to outputs, and mutations add neurons and links
						from there.
					</p>

					<Diagram caption="Red marks what each mutation added. Additions that help tend to stick, because their owners get picked as parents.">
						<BrainGrowth />
					</Diagram>

					<p>
						Two tricks make this work. Every new link gets a number,
						so two brains with different shapes can still be crossed.
						And similar brains are grouped into species, which gives a
						new idea time to improve before it has to compete with
						everyone else.
					</p>
				</section>

				<section className="article-section">
					<h2>Design decisions</h2>
					<p>
						The concept is mine, and Claude Code wrote the code,
						working under my direction.
					</p>

					<div className="feature-list">
						<div className="feature-item">
							<span className="feature-number">Visible</span>
							<div>
								<h3>Every part of NEAT gets a view</h3>
								<p>
									You can't see a brain grow in a fitness number.
									Species, live brains, crossover and brain size
									all have their own view on screen.
								</p>
							</div>
						</div>
						<div className="feature-item">
							<span className="feature-number">Tested</span>
							<div>
								<h3>Prove the core on something boring first</h3>
								<p>
									Before any creature existed, the NEAT core had
									to solve XOR, the standard test from the
									original paper. If XOR fails, the bug is in the
									core, and that's far harder to find inside a
									living world.
								</p>
							</div>
						</div>
						<div className="feature-item">
							<span className="feature-number">Portable</span>
							<div>
								<h3>No engine in the core</h3>
								<p>
									The core is plain standard C++, with no
									exceptions, RTTI or global state, so it's ready
									to compile inside an Unreal module.
								</p>
							</div>
						</div>
					</div>
				</section>

				<section className="article-section">
					<h2>The ecosystem</h2>
					<p>
						120 prey (circles) look for food while 20 predators (red
						triangles) hunt them. Both teams evolve with rtNEAT, the
						real-time version of NEAT. It has no generations, so the
						world never stops to breed.
					</p>

					<Diagram caption="For the prey this happens every 10 ticks. A prey that gets caught is replaced straight away.">
						<Flow
							steps={[
								{
									title: "Everyone lives",
									text: "Eating, or trying to",
								},
								{
									title: "Remove a poor performer",
									text: "Only if it's old enough to be judged",
									tone: "danger",
								},
								{
									title: "Pick a good species",
									tone: "choice",
								},
								{
									title: "Its child takes the spot",
									tone: "good",
								},
							]}
							loop="The world keeps running the whole time."
						/>
					</Diagram>

					<p>
						A prey sees food and hunters in five slices of a
						150-degree view, plus the wall straight ahead. Its brain
						answers with a turn and a speed. Links may loop back,
						which gives it a little memory.
					</p>
				</section>

				<figure className="article-figure">
					<img
						loading="lazy"
						src="/Portfolio/images/neat-creatures/ecosystem.jpg"
						alt="The ecosystem with the best prey's genome on the right"
					/>
					<figcaption>
						Tick 313,000. The selected prey has 32 hidden neurons and
						134 connections. Node brightness is its live activation.
						Below: species over time, mean brain size and fitness for
						both teams.
					</figcaption>
				</figure>

				<section className="article-section">
					<h2>Hide and seek</h2>
					<p>
						This is a much smaller version of OpenAI's hide and seek:
						one hider, one seeker and an arena with four half-closed
						rooms. Both have the same senses: five wall rays, five
						slices of view for the opponent, and two signals for "are
						we still hiding?" and "am I seen?".
					</p>

					<Diagram caption="One match.">
						<Flow
							steps={[
								{
									title: "100 ticks to hide",
									text: "The seeker is frozen",
									tone: "good",
								},
								{
									title: "300 ticks to seek",
									text: "Both move",
									tone: "danger",
								},
								{
									title: "Score",
									text: "The seeker earns every tick it can see the hider. The hider earns the rest.",
									tone: "dark",
								},
							]}
						/>
					</Diagram>

					<p>
						Two populations evolving against each other can go round
						in circles: hiders learn a trick, seekers beat it, and
						hiders go back to an old trick the seekers have forgotten.
						To prevent that, every generation's champion joins a hall
						of fame, and each brain also has to play against older
						champions.
					</p>

					<Diagram caption="Each brain meets 3 opponents from 2 start positions, so one lucky match counts for less.">
						<Flow
							steps={[
								{ title: "100 brains per team" },
								{
									title: "Play 3 champions",
									text: "The latest one and 2 random older ones",
									tone: "choice",
								},
								{
									title: "Breed the best",
									tone: "good",
								},
								{
									title: "Champion joins the hall of fame",
									tone: "dark",
								},
							]}
							loop="Repeat for the next generation."
						/>
					</Diagram>
				</section>

				<figure className="article-figure">
					<img
						loading="lazy"
						src="/Portfolio/images/neat-creatures/hide-and-seek.jpg"
						alt="Hide and seek replay with the seeker's view cone and the hider's brain"
					/>
					<figcaption>
						Generation 284. The seeker (red) has come round the centre
						box and found the hider (green). The yellow line means
						"seen this tick". The chart shows the best and mean score
						of both teams per generation.
					</figcaption>
				</figure>

				<section className="article-section">
					<h2>Problems and fixes</h2>

					<h3>XOR got stuck at exactly 9.000</h3>
					<p>
						In early runs, 2 of 5 seeds never solved XOR. Weights
						drifted to their limit, the outputs froze at 0 or 1, and
						the score sat on 9.000 for over 250 generations. Smaller
						weight limits and a species count that corrects itself
						fixed it.
					</p>

					<h3>Species kept appearing and vanishing</h3>
					<p>
						In the first ecosystem run the species count jumped from 8
						to 1 to 9. Each species was picking a new representative
						at every replacement. That's fine once per generation, but
						here it happened hundreds of times in a few thousand
						ticks. Keeping the representatives fixed, and adjusting the species threshold more gently, held the count at 8.
					</p>

					<h3>The tricky mazes weren't tricky</h3>
					<p>
						A maze was meant to fool brains that just head for the
						goal. Three home-made mazes fooled nobody, so the project
						uses a published benchmark, the "hard maze", which does.
					</p>
				</section>

				<section className="article-section">
					<h2>Results</h2>
					<div className="table-scroll">
						<table className="article-table">
							<thead>
								<tr>
									<th>Experiment</th>
									<th>Result</th>
								</tr>
							</thead>
							<tbody>
								<tr>
									<td>XOR, 100 runs</td>
									<td>
										100 solved, in 43.5 generations on average
									</td>
								</tr>
								<tr>
									<td>Hard maze, 20 runs of 300 generations</td>
									<td>
										Rewarding distance to the goal solved 0.
										Rewarding new behaviour (novelty search)
										solved 7.
									</td>
								</tr>
								<tr>
									<td>Ecosystem, 100,000 ticks</td>
									<td>
										Prey average about 12 hidden neurons with
										predators and about 5 without
									</td>
								</tr>
								<tr>
									<td>Hide and seek, 3 runs of 300 generations</td>
									<td>
										Seekers beat the first champions' result in
										2 of 3 runs, hiders in 1 of 3. Brains grew
										from 0 to between 11 and 16 hidden neurons.
									</td>
								</tr>
							</tbody>
						</table>
					</div>
					<p>
						A caution about the ecosystem number: caught prey are
						replaced more often, and every birth is another chance to
						add a neuron. Some of that growth may be drift, and that
						hasn't been tested yet.
					</p>
					<p>
						A HyperNEAT experiment is in there too, and the whole
						project has 38 unit tests.
					</p>
				</section>

				<section className="article-section">
					<h2>What's next</h2>
					<p>
						First, making hide and seek reliable, with more matches
						per brain and a softer score for the seeker. After that,
						teams of two and boxes the hider can push.
					</p>
					<p>
						Then Unreal Engine 5. The plan is to train here, where
						matches run fast, and play the evolved brains there. A
						brain saves to a small text file, and Unreal would rebuild
						the sensors with line traces that return the same numbers
						the brain learned on.
					</p>
				</section>
			</div>
		),
	};
}

export default article_4;
