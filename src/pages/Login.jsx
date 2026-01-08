// --src/pages/Login.jsx--

import { useState, useContext } from "react";
import {
  Container,
  TextField,
  Button,
  Typography,
  Paper,
  Alert,
  Snackbar,
} from "@mui/material";
import Box from "@mui/material/Box";
import { Formik, Form, Field } from "formik";
import axios from "axios";
import Link from "@mui/material/Link";
import { useHistory } from "react-router-dom";
import { AppContext } from "../context/AppContext";

const fieldSx = {
  "& .MuiInputBase-input": {
    color: "#d1d0d0ff",
    WebkitTextFillColor: "#d1d0d0ff",
  },
  "& .MuiOutlinedInput-root": {
    borderRadius: "12px",
    "& fieldset": {
      borderColor: "#1de9b6",
    },
    "&:hover fieldset": {
      borderColor: "#1de9b6",
    },
    "&.Mui-focused fieldset": {
      borderColor: "#00e5ff",
    },
  },
  "& select": {
    backgroundColor: "transparent",
    color: "#a8a7a7ff",
  },
  "& .MuiInputLabel-root": {
    color: "#00e5ff",
  },
  "& .MuiInputLabel-root.Mui-focused": {
    color: "#1de9b6",
  },
};

const Login = () => {
  const [isLoginForm, setIsLoginForm] = useState(true);
  const history = useHistory();
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "error",
  });
  const { setIsLoggedIn } = useContext(AppContext);

  const handleLogin = async (values) => {
    if (values.email !== "admin@gmail.com" || values.password !== "admin123") {
      setSnackbar({
        open: true,
        message: "Only admin can login",
        severity: "error",
      });
      return;
    }

    try {
      await axios.post(
        "https://generateapi.techsnack.online/auth/login",
        values,
        { headers: { Authorization: "0xboU7GLQsRBYLkq" } }
      );

      setIsLoggedIn(true);
      setSnackbar({
        open: true,
        message: "Login Success",
        severity: "success",
      });
      history.push("/dashboard");
    } catch (err) {
      setSnackbar({
        open: true,
        message: "Login Failed",
        severity: "error",
      });
    }
  };

  const handleSignup = async (values, { resetForm }) => {
    try {
      await axios.post(
        "https://generateapi.techsnack.online/auth/signUp",
        values,
        { headers: { Authorization: "0xboU7GLQsRBYLkq" } }
      );

      setSnackbar({
        open: true,
        message: "Sign Up Success",
        severity: "success",
      });
      resetForm();
      setIsLoginForm(true);
    } catch (err) {
      setSnackbar({
        open: true,
        message: "Sign Up Failed",
        severity: "error",
      });
    }
  };
  return (
    <>
      <Box
        sx={{
          py: 10,
          background:
            "radial-gradient(circle at top, rgba(0,229,255,0.08), transparent 40%), #0b1220",
          minHeight: "82vh",
          display: "flex",
          alignItems: "center",
          backgroundImage: `
          linear-gradient(
              rgba(15, 32, 39, 0.45),
              rgba(44, 83, 100, 0.45)
            ),
            url("/img/hero-bg.png")
          `,
          backgroundSize: "cover",
          backgroundPosition: "center",
          color: "#000",
        }}
      >
        <Container maxWidth="sm">
          <Paper
            sx={{
              p: 4,
              backgroundColor: "#030709",
              color: "#000",
              boxShadow: " 0px 0px 15px 5px #1de9b6",
              animation: "pulse 2.0s ease-in-out infinite",
              "@keyframes pulse": {
                "0%": {
                  transform: "scale(1)",
                },
                "50%": {
                  transform: "scale(1.03)",
                },
                "100%": {
                  transform: "scale(1)",
                },
              },
            }}
          >
            <Typography variant="h5" gutterBottom sx={{ color: "#fff" }}>
              Login
            </Typography>
            {isLoginForm ? (
              // --login-form--

              <Formik
                enableReinitialize
                initialValues={{ email: "", password: "" }}
                onSubmit={handleLogin}
              >
                {({ values }) => (
                  <Form>
                    <Field
                      name="email"
                      type="email"
                      label="Email"
                      value={values.email || ""}
                      as={TextField}
                      fullWidth
                      margin="normal"
                      sx={fieldSx}
                    />

                    <Field
                      name="password"
                      type="password"
                      label="Password"
                      value={values.password || ""}
                      as={TextField}
                      fullWidth
                      margin="normal"
                      sx={fieldSx}
                    />

                    <Button
                      type="submit"
                      variant="contained"
                      fullWidth
                      sx={{
                        mb: 2,
                        mt: 2,
                        fontWeight: 600,
                        color: "#000",
                        background: "linear-gradient(90deg, #00e5ff, #1de9b6)",
                        "&:hover": {
                          background:
                            "linear-gradient(90deg, #1de9b6, #00e5ff)",
                        },
                      }}
                    >
                      Login
                    </Button>

                    <Link
                      href="#"
                      underline="none"
                      onClick={() => setIsLoginForm(false)}
                      sx={{
                        fontSize: "18px",
                        display: "block",
                        textAlign: "center",
                        marginTop: "10px",
                      }}
                    >
                      <span style={{ color: "#666" }}>
                        Don't have an Account?
                      </span>
                      Sign Up
                    </Link>
                  </Form>
                )}
              </Formik>
            ) : (
              // --signUp-form--

              <Formik
                enableReinitialize
                initialValues={{ name: "", email: "", password: "" }}
                onSubmit={handleSignup}
              >
                {({ values }) => (
                  <Form>
                    <Field
                      name="name"
                      label="Name"
                      value={values.name || ""}
                      as={TextField}
                      fullWidth
                      margin="normal"
                      sx={fieldSx}
                    />

                    <Field
                      name="email"
                      label="Email"
                      value={values.email || ""}
                      as={TextField}
                      fullWidth
                      margin="normal"
                      sx={fieldSx}
                    />

                    <Field
                      name="password"
                      type="password"
                      value={values.password || ""}
                      label="Password"
                      as={TextField}
                      fullWidth
                      margin="normal"
                      sx={fieldSx}
                    />

                    <Button
                      type="submit"
                      variant="contained"
                      fullWidth
                      sx={{
                        mb: 2,
                        mt: 2,
                        fontWeight: 600,
                        color: "#000",
                        background: "linear-gradient(90deg, #00e5ff, #1de9b6)",
                        "&:hover": {
                          background:
                            "linear-gradient(90deg, #1de9b6, #00e5ff)",
                        },
                      }}
                    >
                      Sign Up
                    </Button>
                  </Form>
                )}
              </Formik>
            )}
          </Paper>
        </Container>
      </Box>

      {/* --snackbar-- */}

      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert
          onClose={() => setSnackbar({ ...snackbar, open: false })}
          severity={snackbar.severity}
          sx={{ width: "100%" }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </>
  );
};

export default Login;
