import React from "react";

// The 30-second version of a project: rows of [label, text].
const Summary = ({ rows }) => (
	<dl className="summary">
		{rows.map(([label, text]) => (
			<div key={label}>
				<dt>{label}</dt>
				<dd>{text}</dd>
			</div>
		))}
	</dl>
);

export default Summary;
