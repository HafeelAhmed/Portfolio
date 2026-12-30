import React from "react";

import Clip from "../../components/common/clip";
import Summary from "../../components/projects/summary";
import {
	Diagram,
	Family,
	Flow,
	Split,
} from "../../components/projects/diagrams";

export function article_5() {
	return {
		slug: "momentum-cube",

		meta: "Puzzle game · Unreal Engine 5",

		title: "Momentum Cube",

		description:
			"A five-level puzzle game built entirely in Unreal Engine 5 Blueprints. How the lasers, platforms and player controller work, and what broke along the way.",

		keywords: [
			"Momentum Cube",
			"Unreal Engine 5",
			"Blueprints",
			"Puzzle game",
			"Gameplay mechanics",
		],

		body: (
			<div className="article-content">
				<Summary
					rows={[
						[
							"What it is",
							"A puzzle game where you guide a cube past lasers, spikes and moving platforms to the exit gate.",
						],
						[
							"My role",
							"I built the mechanics: lasers, platforms and switches. A friend did the levels and the set dressing.",
						],
						["Tools", "Unreal Engine 5, entirely in Blueprints."],
						[
							"Result",
							"A playable demo with 5 levels, made in about a month. It isn't optimized.",
						],
					]}
				/>

				<figure className="article-figure">
					<Clip
						src="/Portfolio/videos/momentum-cube.mp4"
						poster="/Portfolio/images/projects/momentum-cube.jpg"
					/>
				</figure>

				<section className="article-section">
					<h2>The idea</h2>
					<p>
						I wanted a puzzle game that keeps reusing the same few
						mechanics in fun new ways. Why a cube? It's the default
						shape, and it was free. The name was picked at random,
						because the cube moves.
					</p>
					<p>
						The goal never changes: work out the puzzle, then reach
						the exit gate. It took the two of us about a month, with
						plenty of slacking off.
					</p>
				</section>

				<section className="article-section">
					<h2>Four lessons and a troll</h2>
					<p>
						There are five levels. The first four teach the
						mechanics. Level 5 combines them and adds some trolling,
						and it's my favourite.
					</p>

					<details className="spoiler">
						<summary>Spoiler: the troll puzzle in level 5</summary>
						<div className="spoiler-body">
							<p>
								Three platforms move at different speeds. The
								slowest one is safe. On the other two, a spike on
								the wall kills you, unless you hug the side wall.
							</p>
							<Split>
								<div className="node node-good">
									<strong>The slowest platform</strong>
									<span>Safe. Just ride it.</span>
								</div>
								<div className="node node-danger">
									<strong>The other two</strong>
									<span>
										A wall spike kills you, unless you hug
										the side wall.
									</span>
								</div>
							</Split>
						</div>
					</details>
				</section>

				<section className="article-section">
					<h2>How the mechanics are built</h2>
					<p>
						The project is small, so I kept all of it in Blueprints.
						Things that hurt you, such as lasers and spikes, inherit
						from one base class. Platforms have a separate base of
						their own.
					</p>

					<Diagram caption="Two separate families. A new hazard starts from the damage base and only adds its own behaviour.">
						<Split>
							<Family
								parent={{
									title: "Damage base",
									text: "Anything that can kill the cube",
								}}
								items={[
									{ title: "Lasers", tone: "danger" },
									{ title: "Spikes", tone: "danger" },
								]}
							/>
							<Family
								parent={{
									title: "Platform base",
									text: "Anything that moves under the cube",
								}}
								items={[{ title: "Moving platforms" }]}
							/>
						</Split>
					</Diagram>

					<p>
						Timing lives in config values, so a platform or a laser
						can be retuned without rewiring its Blueprint.
					</p>

					<h3>What a laser does</h3>
					<p>
						The laser casts a ray from its origin and spawns the beam
						mesh. What happens next depends on what the ray hits.
					</p>

					<Diagram caption="The same check handles the player and any block that can be destroyed.">
						<Flow
							steps={[
								{
									title: "Cast a ray",
									text: "From the laser's origin",
									tone: "dark",
								},
								{
									title: "What did it hit?",
									text: "Player, destructible actor, or something else",
									tone: "choice",
								},
								{
									title: "Player or destructible",
									text: "Play the dissolve effect, then destroy it",
									tone: "danger",
								},
							]}
						/>
					</Diagram>
				</section>

				<section className="article-section">
					<h2>What broke, and how I fixed it</h2>

					<h3>Physics objects couldn't push the player</h3>
					<p>
						I wanted smooth movement, like Unreal's own character,
						inside a game that runs on physics. The catch was that
						physics objects then couldn't push the player at all. I
						wrote a custom player controller in Blueprints to get
						both.
					</p>

					<h3>Lifts pushed the player into the void</h3>
					<p>
						A lift coming down on the player didn't stop. It shoved
						the cube straight out of the level. Now a lift checks for
						a movable object below it and waits until the space is
						clear.
					</p>

					<Diagram caption="The lift waits for you instead of posting you through the floor.">
						<Flow
							steps={[
								{ title: "Lift moves", tone: "dark" },
								{
									title: "Movable object below?",
									tone: "choice",
								},
								{
									title: "Yes: stop",
									text: "Wait until it's clear",
									tone: "danger",
								},
								{
									title: "Clear: continue",
									tone: "good",
								},
							]}
							loop="Checked for as long as the lift is moving."
						/>
					</Diagram>
				</section>

				<section className="article-section">
					<h2>What happened when friends played it</h2>
					<p>
						My friends needed more than 15 minutes for the final
						level. I need about 1, which mostly proves that I know
						where the spikes are.
					</p>
					<p>
						The more useful result: every one of them got past one
						puzzle without understanding it. If you can pass a puzzle
						by accident, it isn't doing its job, so that's the one I
						would redesign.
					</p>
				</section>

				<section className="article-section">
					<h2>Where it stands</h2>
					<p>
						It's a playable demo and it isn't optimized. Nothing we
						planned was cut.
					</p>
				</section>
			</div>
		),
	};
}

export default article_5;
