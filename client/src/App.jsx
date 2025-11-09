import { useState, useEffect } from "react";
import "./App.css";

function App() {
	const [msg, setMsg] = useState("");

	useEffect(() => {
		fetch(`${import.meta.env.VITE_PUBLIC_API_URL}/msg`)
			.then((res) => res.json())
			.then((data) => setMsg(data.message))
			.catch((err) => console.error("Error fetching message:", err));
	}, []);

	return (
		<>
			<h1>Vite + React</h1>
			<div className="card">
				<button>Msg is {msg}</button>
			</div>
		</>
	);
}

export default App;
