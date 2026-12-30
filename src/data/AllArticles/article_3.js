import React from "react";
import { Link } from "react-router-dom";

import Clip from "../../components/common/clip";
import Summary from "../../components/projects/summary";
import {
	Diagram,
	Flow,
	SensorWheel,
	Split,
} from "../../components/projects/diagrams";
import { getArticleLink } from "../links";

export function article_3() {
	return {
		slug: "life-simulator",

		meta: "Personal project · Unreal Engine 5.8",

		title: "Life Simulator",

		description:
			"Creatures with small neural networks evolve to eat, fight and survive in a 3D arena in Unreal Engine 5.8.",

		keywords: [
			"Unreal Engine 5",
			"C++20",
			"Neuroevolution",
			"Artificial life",
			"Instanced Static Meshes",
			"Claude Code",
		],

		body: (
			<div className="article-content">
				<Summary
					rows={[
						[
							"What it is",
							"An artificial-life simulation in 3D. Nobody tells the creatures how to survive. Evolution works it out.",
						],
						[
							"My role",
							"Concept and direction.",
						],
						[
							"Tools",
							"Unreal Engine 5.8, C++20, Enhanced Input, Instanced Static Meshes, CMake, Claude Code.",
						],
						[
							"Result",
							"A working prototype. Trained creatures reached the 3,000-tick cap on all 8 test seeds. Random ones died out after 2,519 ticks on average.",
						],
					]}
				/>

				<p className="article-note">
					This is still a prototype, and I'm still improving it and
					adding to it.
				</p>

				<figure className="article-figure">
					<Clip
						src="/Portfolio/videos/life-simulator.mp4"
						poster="/Portfolio/images/life-simulator/start.jpg"
					/>
					<figcaption>
						A trained population at 20 ticks per second, then the
						camera following the fittest creature. The dotted circle
						and spokes are what its brain can see.
					</figcaption>
				</figure>

				<section className="article-section">
					<h2>The idea</h2>
					<p>
						I was interested in evolution, and I wanted to see how a
						neural network learns. So the creatures, called Lives,
						get a small brain, a body and a limited amount of energy.
						Brains that do well get copied with small random changes.
						Brains that do badly don't get copied.
					</p>
					<p>
						It uses the core systems of{" "}
						<Link to={getArticleLink("grid-evolution")}>
							Grid Evolution
						</Link>
						, which never depended on its renderer. That made it
						possible to put Unreal on top and swap the grid for
						smooth, continuous movement.
					</p>

					<Diagram caption="An episode ends when every Life is dead, or at the tick cap.">
						<Flow
							steps={[
								{
									title: "80 Lives, 9 Destroyers",
									text: "Dropped into a 64 × 48 m arena with food",
								},
								{
									title: "They live and die",
									text: "Every Life collects a score",
								},
								{
									title: "Keep the 10 best brains",
									text: "They have to be different from each other",
									tone: "good",
								},
								{
									title: "Fill the next arena",
									text: "80% mutated copies, 20% exact copies",
									tone: "dark",
								},
							]}
							loop="Then the next episode starts."
						/>
					</Diagram>
				</section>

				<section className="article-section">
					<h2>Design decisions</h2>
					<p>
						The concept is mine, and Claude Code wrote the code,
						working under my direction.
					</p>

					<h3>The enemy is simple</h3>
					<p>
						Destroyers are hardcoded. They have no brain and only do
						two things: walk 5 to 8 metres, then stop and attack 10
						times. Their energy never drains, so the only way to get
						rid of one is to fight it.
					</p>

					<h3>Moving costs energy</h3>
					<p>
						I wanted movement to cost energy from the start, because
						nothing is free. Every metre costs 0.5 energy, on top of
						the energy a Life loses just by being alive. Standing
						still while doing nothing costs extra too.
					</p>
					<p>
						It matters more than it sounds. Without that cost, a
						creature gliding at full speed sweeps up food by
						accident, and even random brains reached the 5,000-tick
						cap on 4 of 5 seeds. If everybody survives, evolution has
						nothing to choose between.
					</p>

					<h3>What gets rewarded</h3>
					<p>
						I wanted staying alive, reproducing and defeating a
						Destroyer to pay off. This is the full score sheet:
					</p>
					<div className="table-scroll">
						<table className="article-table">
							<thead>
								<tr>
									<th>What the Life did</th>
									<th>Score</th>
								</tr>
							</thead>
							<tbody>
								<tr>
									<td>Stayed alive for one tick</td>
									<td>+1</td>
								</tr>
								<tr>
									<td>Ate one piece of food</td>
									<td>+20</td>
								</tr>
								<tr>
									<td>Had an offspring</td>
									<td>+40</td>
								</tr>
								<tr>
									<td>Killed another Life</td>
									<td>+25</td>
								</tr>
								<tr>
									<td>Killed a Destroyer</td>
									<td>+500</td>
								</tr>
								<tr>
									<td>Ate the Destroyer it killed</td>
									<td>+2,000</td>
								</tr>
								<tr>
									<td>Stood still doing nothing, per tick</td>
									<td>−0.5</td>
								</tr>
								<tr>
									<td>Circled or wiggled in place, per tick</td>
									<td>−1</td>
								</tr>
							</tbody>
						</table>
					</div>
				</section>

				<section className="article-section">
					<h2>How a creature sees and thinks</h2>
					<p>
						A Life sees the world as 8 slices around its body, up to
						6 metres away. Each slice reports how close the nearest
						food, Life, Destroyer and wall are, and how much energy
						the nearest body has. That suits steering: "food in my
						front-left slice" easily becomes "turn left a little".
					</p>

					<Diagram caption="8 slices with 5 readings each, plus 4 readings about itself (energy, attack ready, food towards the next offspring, speed), make 44 inputs.">
						<SensorWheel />
					</Diagram>

					<Diagram caption="The 44-16-16-4 network. All four outputs apply in the same tick, so a Life can move, eat and attack at once.">
						<Flow
							steps={[
								{ title: "44 inputs", text: "What it sees and feels" },
								{
									title: "16 + 16 neurons",
									text: "Two hidden layers",
									tone: "dark",
								},
								{
									title: "4 outputs",
									text: "Turn, throttle, attack, eat what it kills",
									tone: "good",
								},
							]}
						/>
					</Diagram>
				</section>

				<section className="article-section">
					<h2>From a grid to open space</h2>
					<p>
						The random number generator, the network, evolution,
						episodes and the brain file format carried over from
						Grid Evolution. Everything that assumed cells had to
						change. The network shape changed as well, so the old
						brains can't be loaded and new ones had to be trained.
					</p>
					<div className="table-scroll">
						<table className="article-table">
							<thead>
								<tr>
									<th>System</th>
									<th>Grid Evolution</th>
									<th>Life Simulator</th>
								</tr>
							</thead>
							<tbody>
								<tr>
									<td>Space</td>
									<td>Cells, one entity each</td>
									<td>Float positions, discs that push apart</td>
								</tr>
								<tr>
									<td>Neighbour lookup</td>
									<td>Occupancy grid</td>
									<td>2 m spatial hash</td>
								</tr>
								<tr>
									<td>Senses</td>
									<td>5×5 cells, 123 inputs</td>
									<td>8 sectors around the body, 44 inputs</td>
								</tr>
								<tr>
									<td>Brain outputs</td>
									<td>Pick 1 of 7 actions</td>
									<td>Turn, throttle, attack, consume</td>
								</tr>
								<tr>
									<td>Per tick</td>
									<td>One action</td>
									<td>Move, eat on contact and attack together</td>
								</tr>
								<tr>
									<td>Attacking</td>
									<td>Any adjacent cell</td>
									<td>Within a 120° cone in front</td>
								</tr>
							</tbody>
						</table>
					</div>
				</section>

				<section className="article-section">
					<h2>How it runs inside Unreal</h2>
					<p>
						The simulation core never includes an Unreal header. The
						same source files compile into the game and into a
						standalone trainer and test runner. Inside Unreal, a
						single manager actor owns the simulation, and it's the
						only place where simulation types turn into Unreal types.
					</p>

					<Diagram caption="One core, two homes. The trainer runs exactly the same rules as the game.">
						<Split>
							<div>
								<h4>In the game</h4>
								<Flow
									steps={[
										{ title: "Simulation core", tone: "dark" },
										{ title: "Manager actor", text: "Converts types and draws" },
									]}
								/>
							</div>
							<div>
								<h4>On the command line</h4>
								<Flow
									steps={[
										{ title: "Simulation core", tone: "dark" },
										{ title: "Trainer and 52 tests", text: "Built with CMake" },
									]}
								/>
							</div>
						</Split>
					</Diagram>

					<Diagram caption="One tick, always in this order.">
						<Flow
							steps={[
								{ title: "Sense and think", text: "All brains in one batch", tone: "dark" },
								{ title: "Lives act", text: "In a shuffled order, so nobody always goes first" },
								{ title: "Destroyers act", tone: "danger" },
								{ title: "Energy drains", text: "Empty means dead" },
								{ title: "Offspring", text: "For Lives that ate 5 food", tone: "good" },
								{ title: "Food respawns" },
								{ title: "Scores and deaths" },
							]}
						/>
					</Diagram>

					<div className="feature-list">
						<div className="feature-item">
							<span className="feature-number">Time</span>
							<div>
								<h3>Fixed ticks, smooth motion</h3>
								<p>
									The simulation runs in whole ticks, from 1 to
									640 per second or flat out, with a 12 ms
									budget per frame so it can't stall the game.
									Poses are blended between the last two ticks,
									so 5 ticks per second still looks smooth at 60
									fps.
								</p>
							</div>
						</div>
						<div className="feature-item">
							<span className="feature-number">Drawing</span>
							<div>
								<h3>Instanced meshes</h3>
								<p>
									Everything is drawn with Instanced Static Mesh
									components and one material that reads colour
									and glow per instance. Instances are hidden and
									reused, never removed, and each component gets
									one batched update per frame.
								</p>
							</div>
						</div>
						<div className="feature-item">
							<span className="feature-number">Tools</span>
							<div>
								<h3>A live inspector</h3>
								<p>
									The HUD shows world stats, the best score of
									each episode and an inspector for the selected
									creature, including what its brain is asking
									for right now.
								</p>
							</div>
						</div>
					</div>
				</section>

				<figure className="article-figure">
					<img
						loading="lazy"
						src="/Portfolio/images/life-simulator/follow.jpg"
						alt="Following the fittest creature with the inspector open"
					/>
					<figcaption>
						Following the fittest creature. "Brain says" shows the
						network's live turn and throttle values.
					</figcaption>
				</figure>

				<section className="article-section">
					<h2>Problems and fixes</h2>

					<h3>Unreal already had those names</h3>
					<p>
						Unreal has globals such as <code>GWarn</code> and{" "}
						<code>GEngine</code>, so constants with similar names
						became ambiguous. Several simulation files also reuse the
						same helper names, which collide when Unreal merges files
						into unity builds. Unity builds are switched off for this
						module.
					</p>

					<h3>The colours were lying</h3>
					<p>
						Auto-exposure brightened the mostly dark arena and washed
						everything out, so the camera uses a fixed exposure. The
						energy colour runs from blue (full) to red (starving) and
						looked pink halfway, because an HSV blend passes through
						magenta. A plain RGB blend fixed it.
					</p>
				</section>

				<section className="article-section">
					<h2>Results</h2>
					<p>
						Averages over 8 seeds the brain had never seen, with a 3,000-tick cap:
					</p>
					<div className="table-scroll">
						<table className="article-table">
							<thead>
								<tr>
									<th>Brains</th>
									<th>Ticks until all die</th>
									<th>Food eaten</th>
									<th>Time idle</th>
								</tr>
							</thead>
							<tbody>
								<tr>
									<td>Random</td>
									<td>2,519</td>
									<td>2,219</td>
									<td>20.2%</td>
								</tr>
								<tr>
									<td>Trained</td>
									<td>3,000 (the cap, every seed)</td>
									<td>3,780</td>
									<td>0.2%</td>
								</tr>
							</tbody>
						</table>
					</div>

					<p>
						The trained creatures also go after the Destroyers. A
						Destroyer stands still while it attacks, so a group can
						surround it and chip away from several sides. In the run
						below, 8 of the 9 were gone within 400 ticks.
					</p>

					<div className="article-image-grid">
						<figure>
							<img
								loading="lazy"
								src="/Portfolio/images/life-simulator/start.jpg"
								alt="Tick 102 with 8 Destroyers"
							/>
							<figcaption>
								Tick 102, with 8 Destroyers (orange diamonds)
								left.
							</figcaption>
						</figure>
						<figure>
							<img
								loading="lazy"
								src="/Portfolio/images/life-simulator/overview.jpg"
								alt="Tick 390 with 1 Destroyer left"
							/>
							<figcaption>Tick 390, with only 1 left.</figcaption>
						</figure>
					</div>

					<p>
						The trainer runs at about 11,500 ticks per second on one
						CPU core. The brain the game loads at startup took 400
						episodes, about 70 seconds. The game itself reaches about
						7,000 ticks per second at max speed with everything still
						being drawn, so you can sit and watch evolution happen.
					</p>
				</section>

				<figure className="article-figure">
					<img
						loading="lazy"
						src="/Portfolio/images/life-simulator/training.jpg"
						alt="Running at max speed after 124 episodes"
					/>
					<figcaption>
						124 episodes and over 600,000 ticks in about a minute and
						a half. The chart on the right shows the best fitness of
						each episode.
					</figcaption>
				</figure>
			</div>
		),
	};
}

export default article_3;
