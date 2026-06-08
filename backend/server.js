require("dotenv").config();

const express = require("express");
const cors = require("cors");
const nodemailer = require("nodemailer");
const db = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

// Konfigurasi Gmail
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});


app.delete("/users/:email", (req, res) => {

  const email = req.params.email;

  db.query(
    "DELETE FROM users WHERE email = ?",
    [email],
    (err, result) => {

      if (err) {
        return res.status(500).json({
          success: false
        });
      }

      res.json({
        success: true
      });
    }
  );
});

// Test Backend
app.get("/", (req, res) => {
  res.send("Backend Eventify berjalan!");
});

// Test Email
app.get("/test-email", async (req, res) => {
  try {

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER,
      subject: "Selamat Datang di Eventify Campus",
      html: `
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
</head>
<body style="font-family: Arial, sans-serif; background:#f4f6f9; padding:30px;">

  <div style="max-width:600px; margin:auto; background:white; border-radius:12px; overflow:hidden; box-shadow:0 4px 12px rgba(0,0,0,0.1);">

    <div style="background:linear-gradient(135deg,#5b50f0,#8b5cf6); padding:30px; text-align:center; color:white;">
      <h1 style="margin:0;">🎉 Eventify Campus</h1>
      <p style="margin-top:10px;">Selamat Datang di Platform Event Kampus</p>
    </div>

    <div style="padding:30px; color:#333;">
      <h2>Halo Nayla,</h2>

      <p>Akun Anda berhasil dibuat dan sudah siap digunakan.</p>

      <table style="width:100%; border-collapse:collapse; margin-top:20px;">
        <tr>
          <td style="padding:10px; border:1px solid #ddd;"><b>Nama</b></td>
          <td style="padding:10px; border:1px solid #ddd;">Nayla</td>
        </tr>
        <tr>
          <td style="padding:10px; border:1px solid #ddd;"><b>Email</b></td>
          <td style="padding:10px; border:1px solid #ddd;">${process.env.EMAIL_USER}</td>
        </tr>
      </table>

      <div style="text-align:center; margin-top:30px;">
        <a href="http://localhost:5500"
           style="
             background:#5b50f0;
             color:white;
             text-decoration:none;
             padding:12px 24px;
             border-radius:8px;
             display:inline-block;
           ">
          Login ke Eventify
        </a>
      </div>

      <p style="margin-top:30px;">
        Terima kasih telah bergabung bersama Eventify Campus.
      </p>
    </div>

    <div style="background:#f8f9fa; padding:20px; text-align:center; font-size:12px; color:#666;">
      © 2026 Eventify Campus<br>
      Platform Manajemen Event Kampus
    </div>

  </div>

</body>
</html>
      `
    });

    console.log("TEST EMAIL BERHASIL");
    res.send("Email berhasil dikirim!");

  } catch (error) {

    console.log("TEST EMAIL ERROR:");
    console.log(error);

    res.status(500).send("Gagal mengirim email");

  }
});

// REGISTER
app.post("/register", (req, res) => {
  console.log("=================================");
  console.log("DATA REGISTER MASUK:");
  console.log(req.body);
  console.log("=================================");

  const {
    nama,
    nim,
    fakultas,
    prodi,
    email,
    password,
  } = req.body;

  const cekEmail =
    "SELECT * FROM users WHERE email = ?";

  db.query(cekEmail, [email], (err, result) => {

    if (err) {
      console.log("DATABASE ERROR:");
      console.log(err);

      return res.status(500).json({
        success: false,
        message: "Database error"
      });
    }

    if (result.length > 0) {
      return res.status(400).json({
        success: false,
        message: "Email sudah terdaftar"
      });
    }

    const sql = `
      INSERT INTO users
      (nama,nim,fakultas,prodi,email,password)
      VALUES (?,?,?,?,?,?)
    `;

    db.query(
      sql,
      [nama, nim, fakultas, prodi, email, password],
      async (err2, result2) => {

        if (err2) {
          console.log("INSERT ERROR:");
          console.log(err2);

          return res.status(500).json({
            success: false,
            message: "Gagal menyimpan data"
          });
        }

        console.log("DATA BERHASIL DISIMPAN");
        console.log("ID:", result2.insertId);

        try {

          console.log("MENGIRIM EMAIL KE:", email);

          const info = await transporter.sendMail({
            from: process.env.EMAIL_USER,
            to: email,
            subject: "Selamat Datang di Eventify Campus",
            html: `
              <h2>Selamat Datang di Eventify Campus</h2>

              <p>Halo ${nama},</p>

              <p>Akun Anda telah berhasil dibuat.</p>

              <table border="1" cellpadding="8">
                <tr>
                  <td>Nama</td>
                  <td>${nama}</td>
                </tr>
                <tr>
                  <td>NIM</td>
                  <td>${nim}</td>
                </tr>
                <tr>
                  <td>Email</td>
                  <td>${email}</td>
                </tr>
              </table>

              <br>

              <p>
                Sekarang Anda dapat login ke Eventify Campus.
              </p>

              <p>
                Salam,<br>
                Tim Eventify Campus
              </p>
            `
          });

          console.log("EMAIL BERHASIL DIKIRIM");
          console.log(info.response);

          return res.json({
            success: true,
            message: "Registrasi berhasil dan email terkirim"
          });

        } catch (emailError) {

          console.log("EMAIL ERROR:");
          console.log(emailError);

          return res.json({
            success: true,
            message: "Registrasi berhasil tetapi email gagal dikirim"
          });

        }
      }
    );
  });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});