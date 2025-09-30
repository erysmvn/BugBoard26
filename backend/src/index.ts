console.log('Backend pronto!');

import express from "express";
import cors from "cors";

class ReportGenerator {
  constructor(private data: number[]) {}
  getAverage() {
    return this.data.reduce((a, b) => a + b, 0) / this.data.length;
  }
}

const app = express();
app.use(cors());

app.get("/report", (req, res) => {
  const r = new ReportGenerator([10, 20, 30]);
  res.json({ media: r.getAverage() });
});

app.get("/", (req, res) => {
  res.send(`
    <body>
        <h1>Server Express attivo 🚀</h1>
        <p>Reindirizzamento a /report...</p>
        <script>
          setTimeout(() => {
            window.location.href = "/report";
          }, 2000);
        </script>
      </body>
    </html>
    `);
});

app.listen(3000, () => console.log("Backend avviato su http://localhost:3000"));