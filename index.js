const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>My Profile</title>
      <style>
        body {
          font-family: Arial, sans-serif;
          background: linear-gradient(135deg, #0f172a, #1e293b);
          color: #f1f5f9;
          height: 100vh;
          margin: 0;
          display: flex;
          justify-content: center;
          align-items: center;
        }
        .card {
          background: rgba(255, 255, 255, 0.07);
          padding: 40px 60px;
          border-radius: 20px;
          backdrop-filter: blur(10px);
          box-shadow: 0 8px 25px rgba(0, 0, 0, 0.3);
          text-align: center;
          width: 420px;
          animation: fadeIn 1s ease-in-out;
        }
        h1 {
          margin: 0;
          font-size: 32px;
          font-weight: 700;
        }
        h2 {
          margin-top: 10px;
          font-size: 22px;
          font-weight: 400;
          color: #cbd5e1;
        }
        p {
          margin-top: 25px;
          font-size: 18px;
          font-style: italic;
          color: #e2e8f0;
        }
        .line {
          width: 80px;
          height: 3px;
          background: #38bdf8;
          margin: 20px auto;
          border-radius: 10px;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      </style>
    </head>
    <body>
      <div class="card">
        <h1>Gabriel Sean Boyet M, Mendoza</h1>
        <h2>NT4101</h2>
        <div class="line"></div>
        <p>"It always seems impossible until it's done."</p>
      </div>
    </body>
    </html>
  `);
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
