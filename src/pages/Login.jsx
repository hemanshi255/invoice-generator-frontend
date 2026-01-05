import { useState, useEffect, useContext } from "react";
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

const Login = ({ onClose }) => {
  const [userData, setUserData] = useState(null);
  const history = useHistory();
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "error",
  });
  const { isLoggedIn, setIsLoggedIn } = useContext(AppContext);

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
            Authorization: "RLFI5jjB5Sy7vUTQ",
          },
        }
      );

      const userRes = await axios.get(
        "https://generateapi.techsnack.online/auth/authUser",
        { headers: { Authorization: "RLFI5jjB5Sy7vUTQ" } }
      );

      alert("Login Successfully");
      setUserData(userRes.data);
      console.log(userRes.data);

      //   onClose();
    } catch (err) {
      console.log(err);
      alert("Login failed");
    }

    if (values.email === "admin@gmail.com" && values.password === "admin123") {
      setIsLoggedIn(true);
      history.push("/dashboard");
    } else {
      setSnackbar({
        open: true,
        message: "invalid Credential",
        severity: "error",
      });
    }
  };

  //   const handleSignup = async (values, { resetForm }) => {
  //     try {
  //       await axios.post(
  //         "https://generateapi.techsnack.online/auth/signUp",
  //         {
  //           name: values.name,
  //           email: values.email,
  //           password: values.password,
  //         },
  //         {
  //           headers: {
  //             Authorization: "RLFI5jjB5Sy7vUTQ",
  //           },
  //         }
  //       );

  //       alert("SignUp successfully");
  //       isLoggedIn(true);
  //       resetForm();
  //     } catch (err) {
  //       console.log(err);
  //       alert("SignUp failed");
  //     }
  //   };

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
          {/* ---login-form--- */}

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

            <Formik
              enableReinitialize
              initialValues={{ email: "", password: "" }}
              onSubmit={handleLogin}
            >
              {({ values, handleChange }) => (
                <Form>
                  <Typography sx={{ marginBottom: "5px", fontWeight: 600 }}>
                    Email
                  </Typography>

                  <Field
                    name="email"
                    type="email"
                    value={values.email || ""}
                    required
                    placeholder="Enter Your Email"
                    style={{
                      width: "100%",
                      padding: "12px 0px 12px 5px",
                      fontSize: "15px",
                      borderRadius: "5px",
                      color: "#a8a7a7ff",
                      WebkitTextFillColor: "#a8a7a7ff",
                      background: "transparent",
                      color: "#00e5ff",
                      borderColor: "#1de9b6",
                      borderColor: "#1de9b6",
                    }}
                  />

                  <Typography sx={{ marginBottom: "5px", fontWeight: 600 }}>
                    Password
                  </Typography>
                  <Field
                    name="password"
                    type="password"
                    value={values.password || ""}
                    required
                    placeholder="Enter Your Password"
                    style={{
                      width: "100%",
                      padding: "12px 0px 12px 5px",
                      fontSize: "15px",
                      borderRadius: "5px",
                      marginBottom: "15px",
                      color: "#a8a7a7ff",
                      WebkitTextFillColor: "#a8a7a7ff",
                      background: "transparent",
                      color: "#00e5ff",
                      borderColor: "#1de9b6",
                      borderColor: "#1de9b6",
                    }}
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
                        background: "linear-gradient(90deg, #1de9b6, #00e5ff)",
                      },
                    }}
                  >
                    Login
                  </Button>
                </Form>
              )}
            </Formik>
          </Paper>
        </Container>
      </Box>

      {/* --snackbar [invalid credential]-- */}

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
