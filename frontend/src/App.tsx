import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Crecks from './Crecks.tsx'

function App() {
  const [report, setReport] = useState<{ media: number } | null>(null);

  useEffect(() => {
    fetch("http://localhost:3000/report")
      .then(res => res.json())
      .then(data => setReport(data));
  }, []);

  return (
    <div>
      <h1>Report</h1>
      {report ? <p>Media: {report.media}</p> : <p>Caricamento...</p>}
      <Crecks />
    </div>
  );
}

export default App;