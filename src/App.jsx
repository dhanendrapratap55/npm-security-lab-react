import axios from "axios";
import _ from "lodash";

export default function App() {
  const packages = ["React", "Axios", "Lodash", "Vite"];
  const sortedPackages = _.sortBy(packages);

  // Axios is included as an example dependency for the npm-feed lab.
  const axiosVersion = axios.VERSION;

  return (
    <main className="container">
      <p className="eyebrow">DEVOPS HANDS-ON LAB</p>
      <h1>Azure Artifacts npm Lab</h1>
      <p className="intro">
        This small React application is used to practise downloading,
        scanning, and managing npm dependencies through Azure Artifacts.
      </p>

      <section className="panel">
        <h2>Application dependencies</h2>
        <ul>
          {sortedPackages.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
        <p className="version">Axios version: {axiosVersion}</p>
      </section>

      <p className="success">React application is running successfully.</p>
    </main>
  );
}
