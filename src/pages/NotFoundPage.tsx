import { navigate } from "../lib/router";
export function NotFoundPage(){return <main className="not-found" id="main"><p className="eyebrow azure">404 / OFF ROUTE</p><h1>KEEP<br/>MOVING.</h1><p>That path doesn’t lead anywhere yet.</p><button className="btn dark" onClick={()=>navigate("/")}>Return home</button></main>}
