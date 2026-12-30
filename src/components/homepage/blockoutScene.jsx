import React from "react";

import "./styles/blockoutScene.css";

// An isometric blockout level drawn from boxes. The course runs along `p`
// (towards the upper right) and `q` is its width (towards the lower right).
const UNIT = 40;
const COS = 0.866;

const project = (p, q, z) =>
	`${((p + q) * COS * UNIT).toFixed(1)},${(((q - p) / 2 - z) * UNIT).toFixed(1)}`;

// [top, left face, right face]
const CONCRETE = ["#fbfbf9", "#c6c9c1", "#a4a89e"];
const GREY = ["#a7aba3", "#7d817a", "#666a63"];
const RED = ["#ff5a49", "#d8281c", "#a51a10"];
const GREEN = ["#4cd964", "#23a33a", "#187a2a"];
const YELLOW = ["#ffe066", "#f4c81f", "#c79d08"];

const Box = ({ at: [p, q, z], size: [dp, dq, h], colors, tiles }) => {
	const top = z + h;
	const lines = [];
	if (tiles) {
		for (let i = 1; i < dp; i++) {
			lines.push([project(p + i, q, top), project(p + i, q + dq, top)]);
		}
		for (let i = 1; i < dq; i++) {
			lines.push([project(p, q + i, top), project(p + dp, q + i, top)]);
		}
	}
	return (
		<g>
			<polygon
				fill={colors[1]}
				points={[
					project(p, q, z),
					project(p, q + dq, z),
					project(p, q + dq, top),
					project(p, q, top),
				].join(" ")}
			/>
			<polygon
				fill={colors[2]}
				points={[
					project(p, q + dq, z),
					project(p + dp, q + dq, z),
					project(p + dp, q + dq, top),
					project(p, q + dq, top),
				].join(" ")}
			/>
			<polygon
				fill={colors[0]}
				points={[
					project(p, q, top),
					project(p + dp, q, top),
					project(p + dp, q + dq, top),
					project(p, q + dq, top),
				].join(" ")}
			/>
			{lines.map((points) => (
				<polyline
					key={points.join()}
					points={points.join(" ")}
					stroke="#d3d6ce"
					fill="none"
				/>
			))}
		</g>
	);
};

const LASER_HEIGHTS = [1.1, 0.8, 0.5, 0.2];

const BlockoutScene = () => (
	<svg
		className="scene"
		viewBox="-14 -345 652 470"
		role="img"
		aria-label="Illustration: a grey blockout level with a red cube riding a moving platform towards a laser gate, a green block and a yellow exit gate."
	>
		{/* Far to near, so closer boxes cover the ones behind them. */}
		<Box at={[11.6, 0, 0.8]} size={[3, 3, 0.5]} colors={CONCRETE} tiles />
		<Box at={[13.2, 0.4, 1.3]} size={[0.3, 0.3, 2]} colors={YELLOW} />
		<Box at={[13.2, 2.3, 1.3]} size={[0.3, 0.3, 2]} colors={YELLOW} />
		<Box at={[13.2, 0.4, 3.3]} size={[0.3, 2.2, 0.3]} colors={YELLOW} />

		<Box at={[10.8, 0, -0.5]} size={[0.8, 3, 1.4]} colors={CONCRETE} />
		<Box at={[10, 0, -0.5]} size={[0.8, 3, 0.9]} colors={CONCRETE} />
		<Box at={[5, 0, -0.5]} size={[5, 3, 0.5]} colors={CONCRETE} tiles />

		<Box at={[8.6, 0, 0]} size={[0.3, 0.3, 1.4]} colors={GREY} />
		<g className="scene-lasers">
			{LASER_HEIGHTS.map((z) => (
				<polyline
					key={z}
					points={`${project(8.75, 0.3, z)} ${project(8.75, 2.7, z)}`}
				/>
			))}
		</g>
		<Box at={[8.6, 2.7, 0]} size={[0.3, 0.3, 1.4]} colors={GREY} />
		<Box at={[6.6, 1.6, 0]} size={[0.8, 0.8, 0.8]} colors={GREEN} />

		<g className="scene-platform">
			<Box at={[2.1, 0.7, -0.4]} size={[1.6, 1.6, 0.4]} colors={GREY} />
			<Box at={[2.5, 1.1, 0]} size={[0.8, 0.8, 0.8]} colors={RED} />
		</g>
		<Box at={[0, 0, -0.5]} size={[2, 3, 0.5]} colors={CONCRETE} tiles />
	</svg>
);

export default BlockoutScene;
