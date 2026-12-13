const express = require("express");
const cors = require("cors");
const app = express();
app.use(express.json());
app.use(
  cors({
    origin: "https://frontend-iota-khaki-23.vercel.app/",
    credentials: true,
  }),
);

app.post("/login", (req, res) => {
  const { Username } = req.body;
  console.log(Username);

 
    if (Username === "JayKumar") {
      return res.json({
        Message: "Done",
      });
    }
  
});

app.listen(8000);
