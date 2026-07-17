const express = require("express");

const app = express();

const PORT = 3000;

// Home Page
app.get("/", (req, res) => {
    res.send(`
        <html>
        <head>
            <title>CI/CD Demo</title>
            <style>
                body{
                    font-family:Arial;
                    background:#f5f5f5;
                    text-align:center;
                    padding-top:80px;
                }

                h1{
                    color:#0b5ed7;
                }

                .box{
                    width:500px;
                    margin:auto;
                    background:white;
                    padding:30px;
                    border-radius:10px;
                    box-shadow:0px 0px 10px gray;
                }
            </style>
        </head>

        <body>

            <div class="box">

                <h1>🚀 AWS CI/CD Pipeline</h1>

                <h2>Node.js Application</h2>

                <p>

                Successfully Deployed

                </p>

                <p>

                Version 1.0

                </p>

            </div>

        </body>

        </html>
    `);
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});