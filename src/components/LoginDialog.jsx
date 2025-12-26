// ===logindialog.jsx===

import React, { useState } from "react";
import axios from "axios";
import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";
import { Formik, Form, Field } from "formik";
import Dialog from "@mui/material/Dialog";
import DialogContent from "@mui/material/DialogContent";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Link from "@mui/material/Link";
import { colors, DialogActions } from "@mui/material";
import { GiFizzingFlask } from "react-icons/gi";

const LoginDialog = ({ open, onClose }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [userData, setUserData] = useState(null);

  const handleLogin = async (values) => {
    try {
      await axios.post(
        "https://generateapi.techsnack.online/auth/login",
        {
          email: values.email,
          password: values.password,
        },
        {
          headers: {
            Authorization: "uNssOYvK2Q3Ko2KG",
          },
        }
      );

      const userRes = await axios.get(
        "https://generateapi.techsnack.online/auth/authUser",
        { headers: { Authorization: "uNssOYvK2Q3Ko2KG" } }
      );

      localStorage.setItem(
        "synolab_user",
        JSON.stringify(userRes.data.Data[0])
      );

      alert("Login Successfully");
      setUserData(userRes.data);
      console.log(userRes.data);

      onClose();
      window.location.reload();
    } catch (err) {
      console.log(err);
      alert("Login failed");
    }
  };

  const handleSignup = async (values, { resetForm }) => {
    try {
      await axios.post(
        "https://generateapi.techsnack.online/auth/signUp",
        {
          name: values.name,
          email: values.email,
          password: values.password,
        },
        {
          headers: {
            Authorization: "uNssOYvK2Q3Ko2KG",
          },
        }
      );

      alert("SignUp successfully");
      setIsLogin(true);
      resetForm();
    } catch (err) {
      console.log(err);
      alert("SignUp failed");
    }
  };
  return (
    <>
      <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth>
        <IconButton
          onClick={onClose}
          sx={{ position: "absolute", right: 8, top: 8, color: "#fff" }}
        >
          <CloseIcon />
        </IconButton>
        <DialogContent sx={{ background: "#0f2027" }}>
          <Box sx={{ display: "flex", justifyContent: "center", mb: 3 }}>
            <GiFizzingFlask size={32} color="#00e5ff" />

            <Typography
              variant="h6"
              sx={{
                fontWeight: 700,
                letterSpacing: "0.12em",
                color: "#fff",
                fontFamily: "Poppins, sans-serif",
              }}
            >
              SYNOLAB
            </Typography>
          </Box>

          {isLogin ? (
            <Formik
              enableReinitialize
              initialValues={{ email: "", password: "" }}
              onSubmit={handleLogin}
            >
              {({ values, handleChange }) => (
                <Form>
                  <Typography
                    sx={{ marginBottom: "5px", fontWeight: 600, color: "#fff" }}
                  >
                    Email
                  </Typography>
                  <Field
                    name="email"
                    value={values.email || ""}
                    required
                    placeholder="Enter Your Email"
                    style={{
                      width: "100%",
                      padding: "10px 0px 10px 10px",
                      fontSize: "15px",
                      border: "1px solid #1de9b6",
                      borderRadius: "5px",
                      color: "#fff",
                      marginBottom: "15px",
                      background: "transparent",
                    }}
                  />

                  <Typography
                    sx={{ marginBottom: "5px", fontWeight: 600, color: "#fff" }}
                  >
                    Password
                  </Typography>
                  <Field
                    name="password"
                    value={values.password || ""}
                    required
                    type="password"
                    placeholder="Enter Your Password"
                    style={{
                      width: "100%",
                      padding: "10px 0px 10px 10px",
                      fontSize: "15px",
                      border: "1px solid #1de9b6",
                      color: "#fff",
                      borderRadius: "5px",
                      marginBottom: "15px",
                      background: "transparent",
                    }}
                  />

                  <DialogActions>
                    <Button
                      type="submit"
                      variant="contained"
                      fullWidth
                      sx={{
                        background: "linear-gradient(90deg, #00e5ff, #1de9b6)",
                        color: "#000",
                        px: 3,
                        fontWeight: 600,
                        borderRadius: "10px",
                        textTransform: "uppercase",
                        "&:hover": {
                          background:
                            "linear-gradient(90deg, #1de9b6, #00e5ff)",
                        },
                      }}
                    >
                      Login
                    </Button>
                  </DialogActions>

                  <Link
                    href="#"
                    onClick={() => setIsLogin(false)}
                    sx={{
                      fontWeight: "bold",
                      fontSize: "18px",
                      display: "block",
                      textAlign: "center",
                      marginTop: "10px",
                      color: "#00e5ff",
                    }}
                  >
                    Create Account
                  </Link>
                </Form>
              )}
            </Formik>
          ) : (
            <Formik
              enableReinitialize
              initialValues={{ name: "", email: "", password: "" }}
              onSubmit={handleSignup}
            >
              {({ values }) => (
                <Form>
                  <Typography
                    sx={{ marginBottom: "5px", fontWeight: 600, color: "#fff" }}
                  >
                    Name
                  </Typography>
                  <Field
                    name="name"
                    value={values.name || ""}
                    required
                    placeholder="Enter Your Name"
                    style={{
                      width: "100%",
                      padding: "10px 0px 10px 10px",
                      fontSize: "15px",
                      border: "1px solid #1de9b6",
                      color: "#fff",
                      borderRadius: "5px",
                      marginBottom: "10px",
                      background: "transparent",
                    }}
                  />

                  <Typography
                    sx={{ marginBottom: "5px", fontWeight: 600, color: "#fff" }}
                  >
                    Email
                  </Typography>
                  <Field
                    name="email"
                    value={values.email || ""}
                    required
                    placeholder="Enter Your Email"
                    style={{
                      width: "100%",
                      padding: "10px 0px 10px 10px",
                      color: "#fff",
                      fontSize: "15px",
                      border: "1px solid #1de9b6",
                      borderRadius: "5px",
                      marginBottom: "10px",
                      background: "transparent",
                    }}
                  />

                  <Typography
                    sx={{ marginBottom: "5px", fontWeight: 600, color: "#fff" }}
                  >
                    password
                  </Typography>
                  <Field
                    name="password"
                    type="password"
                    value={values.password || ""}
                    required
                    placeholder="Enter Your Password"
                    style={{
                      width: "100%",
                      padding: "10px 0px 10px 10px",
                      color: "#fff",
                      fontSize: "15px",
                      border: "1px solid #1de9b6",
                      borderRadius: "5px",
                      marginBottom: "10px",
                      background: "transparent",
                    }}
                  />

                  <DialogActions>
                    <Button
                      type="submit"
                      variant="contained"
                      fullWidth
                      sx={{
                        background: "linear-gradient(90deg, #00e5ff, #1de9b6)",
                        color: "#000",
                        px: 3,
                        fontWeight: 600,
                        borderRadius: "10px",
                        textTransform: "uppercase",
                        "&:hover": {
                          background:
                            "linear-gradient(90deg, #1de9b6, #00e5ff)",
                        },
                      }}
                    >
                      Sign Up
                    </Button>
                  </DialogActions>
                </Form>
              )}
            </Formik>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
};

export default LoginDialog;
