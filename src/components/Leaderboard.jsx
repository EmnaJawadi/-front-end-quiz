import React from 'react';


export default function Leaderboard({ players }) {
return (
<div className="leaderboard slide-up">
<h2>🏆 Classement</h2>
<ul>
{players.map((p, i) => (
<li key={i}>#{i + 1} — {p.name} : {p.score}</li>
))}
</ul>
</div>
);
}