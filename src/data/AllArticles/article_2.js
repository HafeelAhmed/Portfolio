import React from "react";
import { Link } from "react-router-dom";

import { getArticleLink } from "../links";
import Clip from "../../components/common/clip";

export function article_2() {
	return {
		slug: "grid-evolution",

		meta: "Personal project",

		title: "Grid Evolution",

		description:
			"An artificial-life simulation in C++17 and raylib. Small neural networks learn to forage, fight and survive through mutation and selection, with an optional OpenCL GPU backend. My concept and direction, with the code written by AI.",

		keywords: [
			"C++17",
			"raylib",
			"Neuroevolution",
			"Artificial life",
			"OpenCL",
			"Data-oriented design",
		],

		body: (
			<div className="article-content">
				<div className="article-intro">
					<p className="article-lead">
						All entities exist within a 2D environment. There are no instructions for these entities about what to eat or how to avoid threats. 
						Those with the most successful brains are used as a template for the next generation which then undergoes change. 
						Within a couple of hundred episodes the entities can then teach themselves.
					</p>

					<div className="project-tech-stack">
						<span className="tech-badge">C++17</span>
						<span className="tech-badge">raylib</span>
						<span className="tech-badge">OpenCL</span>
						<span className="tech-badge">Neuroevolution</span>
					</div>
				</div>

				<figure className="article-figure article-figure-large">
					<Clip
						src="/Portfolio/videos/grid-evolution.mp4"
						poster="/Portfolio/images/grid-evolution/trained.jpg"
					/>
					<figcaption>
						A trained population (generation 877) running from
						tick 0. Blue circles are Lives, green squares are food,
						orange diamonds are Destroyers.
					</figcaption>
				</figure>

				<p className="article-note">
					The idea and the direction are mine. AI wrote the code,
					working under my direction.
				</p>

				<div className="project-info-grid">
					<div className="project-info-card">
						<span>Language</span>
						<strong>C++17</strong>
					</div>
					<div className="project-info-card">
						<span>Rendering</span>
						<strong>raylib</strong>
					</div>
					<div className="project-info-card">
						<span>Learning</span>
						<strong>Neuroevolution</strong>
					</div>
					<div className="project-info-card">
						<span>Tests</span>
						<strong>76 unit tests</strong>
					</div>
				</div>

				<section className="article-section">
					<h2>Where the idea came from</h2>

					<p>
						I wanted to see how a life with only one purpose,
						staying alive, would behave if it had its own neural
						network and nobody told it what to do. Nothing is
						scripted. Each Life has a small brain and a few rules
						about energy and food, and selection keeps whatever
						works.
					</p>

					<p>
						I also wanted the system to be independent of any
						rendering framework. raylib only draws the world, and
						the simulation itself doesn't know it exists. If I want
						to use the same system inside Unreal, I should be
						able to drop it in and put Unreal on top instead.
						That has since happened in{" "}
						<Link to={getArticleLink("life-simulator")}>
							Life Simulator
						</Link>
						, which was built with Claude Code under my direction.
					</p>
				</section>

				<section className="article-section">
					<h2>The rules</h2>

					<p>
						The world is a grid, and each cell holds at most one
						food item, Life or Destroyer. Every tick, each entity
						gets one action.
					</p>

					<div className="feature-list">
						<div className="feature-item">
							<span className="feature-number">Life</span>
							<div>
								<h3>The creatures that learn</h3>
								<p>
									Each life can see a 5x5 square. The 123-16-16-8 neural network then chooses for a life to either pause, go in one of 4 directions, 
									attack and/or eat. Energy is lost each tick. Attacking also uses energy and has a time before it can be done again. 
									Once a life has eaten 5 food items it then produces offspring which has a possibly mutated version of its brain.
								</p>
							</div>
						</div>

						<div className="feature-item">
							<span className="feature-number">Destroyer</span>
							<div>
								<h3>The threat</h3>
								<p>
									Destroyers have no brain. Each one runs a
									simple state machine that walks 5 to 8
									cells, attacks a few times and starts again.
									Their energy never drains, so only Lives
									can kill them, and doing so earns a big
									fitness bonus.
								</p>
							</div>
						</div>

						<div className="feature-item">
							<span className="feature-number">Episode</span>
							<div>
								<h3>Selection</h3>
								<p>
									When every Life is dead, the episode ends.
									The next one starts from the 10 best
									distinct brains, with 80% of the new Lives
									getting mutated copies and 20% getting
									exact copies. Fitness is ticks
									survived, plus bonuses for food, children
									and kills, minus penalties for idling.
								</p>
							</div>
						</div>
					</div>
				</section>

				<div className="article-image-grid">
					<figure>
						<img
							loading="lazy"
							src="/Portfolio/images/grid-evolution/random-start.jpg"
							alt="Episode 1 with random brains"
						/>
						<figcaption>
							Episode 1 with random brains. Food piles up because
							nobody is eating it.
						</figcaption>
					</figure>
					<figure>
						<img
							loading="lazy"
							src="/Portfolio/images/grid-evolution/trained.jpg"
							alt="Trained population after 1,650 ticks"
						/>
						<figcaption>
							Trained brains after 1,650 ticks: most of the food
							is gone and the population holds at about 80.
						</figcaption>
					</figure>
				</div>

				<section className="article-section">
					<h2>Why neuroevolution</h2>

					<p>
						Gradient based reinforcement learning relies on a differentiable environment and training process. 
						The neuroevolutionary approach only requires an end-of-life score. 
						That made it possible to build both the neural network and the forward pass from first principles,
						without using any ML libraries.

					</p>

					<p>
						As well as allowing me to define a suitable fitness function (such as a Life’s 
						lifespan, food intake and/or destruction of a Destroyer), 
						the identical forward pass for each Life means that the whole population can be assessed 
						in one ‘batch’. This enabled the use of a GPU as a backend for processing.
					</p>
				</section>

				<section className="article-section">
					<h2>How the code is structured</h2>

					<p>
						The simulation is a library with no rendering
						dependency, so it can be reused in Unreal or anywhere
						else. The raylib GUI, a headless trainer and the test
						runner all link against it. If simulation code ever
						called raylib, the headless build would fail to link,
						so the linker itself keeps the two apart.
					</p>

					<div className="feature-list">
						<div className="feature-item">
							<span className="feature-number">01</span>
							<div>
								<h3>Data-oriented entities</h3>
								<p>
									There are only three kinds of thing, so
									instead of a full ECS or a virtual{" "}
									<code>update()</code> per object, each
									archetype is a plain struct in a dense
									vector, and behaviour lives in systems that
									run in a fixed order each tick. The data
									stays cache friendly, and each rule can be
									tested on a small, purpose-built world.
								</p>
							</div>
						</div>

						<div className="feature-item">
							<span className="feature-number">02</span>
							<div>
								<h3>Two-phase death</h3>
								<p>
									An attack can kill a Life that hasn't acted
									yet this tick, while other systems still
									hold references into the vector. Dead Lives
									are only flagged during the tick and erased
									once at the end, so no reference is
									invalidated mid-loop.
								</p>
							</div>
						</div>

						<div className="feature-item">
							<span className="feature-number">03</span>
							<div>
								<h3>No exceptions</h3>
								<p>
									Unreal builds with exceptions disabled, so
									this project does the same. Anything that can fail
									(config parsing, model files, OpenCL)
									returns a <code>[[nodiscard]]</code>{" "}
									<code>Result&lt;T&gt;</code>, so ignoring
									an error is a compiler warning.
								</p>
							</div>
						</div>

						<div className="feature-item">
							<span className="feature-number">04</span>
							<div>
								<h3>Deterministic runs</h3>
								<p>
									The project has its own PCG32 random
									generator and distributions, because the standard
									library's distributions can differ between
									compilers. The same seed and config always
									replay the same run, and there are tests
									for that.
								</p>
							</div>
						</div>

						<div className="feature-item">
							<span className="feature-number">05</span>
							<div>
								<h3>Events instead of polling</h3>
								<p>
									The UI needs to know when an episode ends,
									but the simulation must not depend on the
									UI. The simulation exposes events, and
									subscribing returns an RAII handle that
									unsubscribes in its destructor, much like
									delegates in Unreal.
								</p>
							</div>
						</div>
					</div>
				</section>

				<section className="article-section">
					<h2>Getting them to actually learn</h2>

					<p>
						The first versions barely learned anything. Most of
						the work on this project was figuring out why.
					</p>

					<p>
						The first problem was the number of actions. The
						first version had 13 actions (wait, plus move, attack and eat in each
						direction). Cutting it to 7 by making attack and eat
						non-directional took the best fitness from 1,094 after
						1,500 episodes to 3,150 after 1,000.
					</p>

					<p>
						The mutations were also too big. With a mutation
						strength of 0.3, the saved "best" brain did
						no better than random ones on new seeds. The
						first-layer weights were around 0.09, so every
						mutation scrambled the network. A sweep of 12 settings
						pointed to 0.05.
					</p>

					<p>
						The last problem was Lives that just stood still. A
						fitness penalty for waiting stopped them wiggling back
						and forth, but they still idled 82 to 97% of the time. A
						diagnostic that logged every action showed that most "idle" ticks were actually failed actions:
						walking into a wall, or into food, which blocked
						movement like a wall. Three changes fixed it: walking
						into food now eats it, idling costs real energy, and
						each episode is seeded from the top 10 brains instead
						of one lucky individual.
					</p>

					<p>
						Tested on 10 seeds the brains were never trained on,
						the first episode lasted:
					</p>

					<table className="article-table">
						<thead>
							<tr>
								<th>Brains</th>
								<th>Ticks until all die</th>
								<th>Time idle</th>
							</tr>
						</thead>
						<tbody>
							<tr>
								<td>Random</td>
								<td>386</td>
								<td>73%</td>
							</tr>
							<tr>
								<td>Before the rule changes</td>
								<td>538</td>
								<td>68%</td>
							</tr>
							<tr>
								<td>Current model</td>
								<td>5,000 (the cap, on every seed)</td>
								<td>6%</td>
							</tr>
						</tbody>
					</table>

					<p>
						That model took about 5 minutes of headless training
						on one CPU core (400 episodes).
					</p>
				</section>

				<figure className="article-figure">
					<img
						loading="lazy"
						src="/Portfolio/images/grid-evolution/combat.jpg"
						alt="Combat between Lives and Destroyers"
					/>
					<figcaption>
						An early generation (episode 10). Cyan rings are Lives
						attacking, red are Destroyers attacking, and an X
						marks a kill.
					</figcaption>
				</figure>

				<section className="article-section">
					<h2>Moving the brains to the GPU</h2>

					<p>
						Every tick, the simulation gathers all sensor inputs
						into one matrix and runs the whole population's
						networks in a single call behind a compute-backend
						interface. That made it possible to add an OpenCL
						backend next to the CPU one and switch between them
						in the config.
					</p>

					<p>
						The first GPU version was slower than the CPU at every
						size: 7 ticks/s against 15 at 8,000 Lives. Because
						Lives are born and die every tick, it was re-uploading
						every genome every tick. The fix was a slot cache on
						the GPU: each genome gets a stable ID, only new ones
						are uploaded, and each tick only the slot indices are
						sent.
					</p>

					<table className="article-table">
						<thead>
							<tr>
								<th>Full simulation, ticks/s</th>
								<th>CPU</th>
								<th>GPU (RX 6600)</th>
							</tr>
						</thead>
						<tbody>
							<tr>
								<td>Default world, ~76 Lives</td>
								<td>
									<strong>7,977</strong>
								</td>
								<td>2,967</td>
							</tr>
							<tr>
								<td>2,000 Lives</td>
								<td>251</td>
								<td>
									<strong>715</strong>
								</td>
							</tr>
							<tr>
								<td>8,000 Lives, 64×64 network</td>
								<td>15</td>
								<td>
									<strong>111</strong>
								</td>
							</tr>
						</tbody>
					</table>

					<p>
						At the default size the CPU still wins because of
						launch and transfer latency. At scale the GPU is up to
						7× faster, and its results match the CPU bit for bit.
					</p>
				</section>

				<figure className="article-figure">
					<img
						loading="lazy"
						src="/Portfolio/images/grid-evolution/inspector.jpg"
						alt="Inspecting a single Life"
					/>
					<figcaption>
						Pausing and clicking a Life shows its energy, food,
						kills, fitness and last action.
					</figcaption>
				</figure>

				<section className="article-section article-section-last">
					<h2>Testing</h2>

					<p>
						The project has its own small test runner and 76 unit
						tests covering the network, evolution, combat and
						energy rules, config and model files, determinism and
						the GPU backend. It builds with zero warnings under{" "}
						<code>-Wall -Wextra -Wpedantic -Wshadow</code>.
					</p>

					<p>
						You can save the best brain at any point and load it
						again later, either in the GUI or in the headless
						trainer.
					</p>

					<div className="project-links">
						<a
							href="https://github.com/HafeelAhmed/grid-evolution"
							target="_blank"
							rel="noopener noreferrer"
							className="project-link"
						>
							<span className="project-link-text">
								Source code on GitHub
							</span>
							<span className="project-link-arrow">↗</span>
						</a>
					</div>
				</section>
			</div>
		),
	};
}

export default article_2;
