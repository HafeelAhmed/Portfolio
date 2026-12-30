import React from "react";

import "./styles/diagrams.css";

/*
 * Diagrams for the project write-ups. Red is a danger, green is a good
 * outcome, yellow is a decision, dark is a brain or a core system.
 */

export const Diagram = ({ caption, children }) => (
	<figure className="diagram">
		<div className="diagram-body">{children}</div>
		<figcaption>{caption}</figcaption>
	</figure>
);

// A chain of steps. `loop` describes the way back to the first step.
export const Flow = ({ steps, loop }) => (
	<>
		<ol className="flow">
			{steps.map(({ title, text, tone = "plain" }) => (
				<li key={title} className={`node node-${tone}`}>
					<strong>{title}</strong>
					{text && <span>{text}</span>}
				</li>
			))}
		</ol>
		{loop && (
			<p className="flow-loop">
				<span aria-hidden="true">↺</span> {loop}
			</p>
		)}
	</>
);

// One parent with the things built on it.
export const Family = ({ parent, items }) => (
	<div className="family">
		<div className="node node-dark">
			<strong>{parent.title}</strong>
			<span>{parent.text}</span>
		</div>
		<ul>
			{items.map(({ title, text, tone = "plain" }) => (
				<li key={title} className={`node node-${tone}`}>
					<strong>{title}</strong>
					{text && <span>{text}</span>}
				</li>
			))}
		</ul>
	</div>
);

export const Split = ({ children }) => <div className="split">{children}</div>;

// Life Simulator: eight sectors around a creature, sector 0 straight ahead.
export const SensorWheel = () => {
	const R = 120;
	const at = (deg, r) => [
		(r * Math.cos((deg * Math.PI) / 180)).toFixed(1),
		(r * Math.sin((deg * Math.PI) / 180)).toFixed(1),
	];
	const sector = (i, r = R) => {
		const [x1, y1] = at(i * 45 - 22.5 - 90, r);
		const [x2, y2] = at(i * 45 + 22.5 - 90, r);
		return `M0 0L${x1} ${y1}A${r} ${r} 0 0 1 ${x2} ${y2}Z`;
	};
	const [foodX, foodY] = at(-45 - 90, 70);
	const [foeX, foeY] = at(90 - 90, 88);

	return (
		<svg
			className="diagram-svg"
			viewBox="-230 -150 460 300"
			role="img"
			aria-label="A creature in the middle of a circle cut into eight equal slices. Food is in the front-left slice and a Destroyer is in the right slice."
		>
			{[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
				<path
					key={i}
					d={sector(i)}
					fill={i === 7 ? "#c9ecce" : i === 2 ? "#f7cdc9" : "#f5f5f2"}
					stroke="#8b9086"
				/>
			))}
			<circle r="17" fill="#1249b8" />
			<path d="M-7 -22L0 -36L7 -22Z" fill="#1249b8" />
			<circle cx={foodX} cy={foodY} r="7" fill="#23a33a" />
			<rect
				x={foeX - 11}
				y={foeY - 11}
				width="22"
				height="22"
				fill="#d8281c"
			/>
			<text x="0" y="-130" textAnchor="middle">
				ahead
			</text>
			<text x="-128" y="-72" textAnchor="end">
				food: steer
			</text>
			<text x="-128" y="-54" textAnchor="end">
				a little left
			</text>
			<text x="130" y="5">
				Destroyer
			</text>
		</svg>
	);
};

// NEAT: the same brain at three ages. Red marks what each step added.
// Links no step touches. Together with i1-o0, every input reaches every output.
const KEPT = [
	["i0", "o0"],
	["i0", "o1"],
	["i1", "o1"],
	["i2", "o0"],
	["i2", "o1"],
];
const GROWTH = [
	{
		label: "Start: inputs wired to outputs",
		hidden: [],
		links: [...KEPT, ["i1", "o0"]],
		added: [],
	},
	{
		label: "A mutation splits a link with a neuron",
		hidden: [[70, 48]],
		links: KEPT,
		added: [["i1", "h0"], ["h0", "o0"]],
	},
	{
		label: "Another adds a link",
		hidden: [[70, 48]],
		links: [...KEPT, ["i1", "h0"], ["h0", "o0"]],
		added: [["i2", "h0"]],
	},
];

export const BrainGrowth = () => (
	<ol className="growth">
		{GROWTH.map(({ label, hidden, links, added }, step) => {
			const pos = {
				i0: [16, 16],
				i1: [16, 60],
				i2: [16, 104],
				o0: [124, 36],
				o1: [124, 84],
			};
			hidden.forEach((p, i) => (pos[`h${i}`] = p));
			const line = ([a, b], isNew) => (
				<line
					key={a + b}
					x1={pos[a][0]}
					y1={pos[a][1]}
					x2={pos[b][0]}
					y2={pos[b][1]}
					stroke={isNew ? "#d8281c" : "#6d726a"}
					strokeWidth={isNew ? 4 : 2}
				/>
			);
			return (
				<li key={label}>
					<svg viewBox="0 0 140 120" aria-hidden="true">
						{links.map((l) => line(l, false))}
						{added.map((l) => line(l, true))}
						{Object.entries(pos).map(([id, [x, y]]) => (
							<rect
								key={id}
								x={x - 9}
								y={y - 9}
								width="18"
								height="18"
								fill={
									id === "h0" && step === 1
										? "#d8281c"
										: "#1c1f24"
								}
							/>
						))}
					</svg>
					<span>{label}</span>
				</li>
			);
		})}
	</ol>
);
