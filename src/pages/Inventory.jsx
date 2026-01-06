// ==src/pages/Inventory.jsx===

import { useState, useEffect } from "react";
import {
  Container,
  TextField,
  MenuItem,
  Button,
  Stack,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Alert,
  Snackbar,
  Paper,
} from "@mui/material";
import Box from "@mui/material/Box";
import { Formik, Form, Field } from "formik";
import axios from "axios";
import { TableContainer } from "@mui/material";

const fieldSx = {
  "& .MuiInputBase-input": {
    color: "#00e5ff",
    WebkitTextFillColor: "#00e5ff",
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
  "& .MuiMenuItem-root": {
    color: "#00e5ff",
    backgroundColor: "#030709",
  },
  "& .MuiMenuItem-root.Mui-selected": {
    backgroundColor: "rgba(0,229,255,0.15)",
  },
  "& .MuiOutlinedInput-root.Mui-disabled fieldset": {
    borderColor: "#00e5ff",
  },
  "& .MuiInputLabel-root.Mui-disabled": {
    color: "#00e5ff",
  },
  "& .MuiInputBase-input.Mui-disabled": {
    WebkitTextFillColor: "#b0f7ff",
  },
};

const glassBg = "rgba(255,255,255,0.04)";
const glassBorder = "rgba(0,229,255,0.25)";
const glowCyan = "0 0 22px rgba(0,229,255,0.45)";
const glowTeal = "0 0 22px rgba(29,233,182,0.45)";

const Inventory = () => {
  const [inventory, setInventory] = useState([]);

  return (
    <>
      <Box
        sx={{
          py: "60px",
          background:
            "radial-gradient(circle at top, rgba(0,229,255,0.08), transparent 40%), #0b1220",
        }}
      >
        <Container maxWidth="md">
          <Typography
            variant="h5"
            gutterBottom
            sx={{
              color: "#fff",
              mb: 2,
            }}
          >
            Inventory
          </Typography>
          {/* ---inventory-form--- */}
          <Paper
            sx={{
              p: 3,
              mb: 4,
              background: glassBg,
              backdropFilter: "blur(16px)",
              borderRadius: "18px",
              border: `1px solid ${glassBorder}`,
              boxShadow: glowTeal,
            }}
          >
            <Typography
              variant="h6"
              sx={{
                fontFamily: "monospace",
                fontStyle: "italic",
                color: "#fff",
                mb: 2,
              }}
            >
              Add Inventory
            </Typography>

            <Formik
              enableReinitialize
              //   initialValues={ini}
              //   onSubmit={handleData}
            >
              {({ values }) => (
                <Form>
                  <Stack spacing={2}>
                    <Field
                      name="product"
                      label="Product"
                      as={TextField}
                      select
                      fullWidth
                      sx={fieldSx}
                    >
                      <MenuItem value="">Select Product</MenuItem>
                      <MenuItem value="nitricacid">Nitric acid</MenuItem>
                      <MenuItem value="ctsyalviolet">Crystal violet</MenuItem>
                      <MenuItem value="phmeter">Ph meter</MenuItem>
                    </Field>

                    <Field
                      name="batch"
                      label="Batch Number"
                      as={TextField}
                      fullWidth
                      sx={fieldSx}
                    />

                    <Field
                      name="expiry"
                      label="Expiry Date"
                      type="date"
                      as={TextField}
                      fullWidth
                      disabled={values.category === "equipment"}
                      sx={fieldSx}
                    />

                    <Field
                      name="quantity"
                      type="number"
                      label="Quantity"
                      as={TextField}
                      fullWidth
                      sx={fieldSx}
                    />

                    <Field
                      name="location"
                      label="Storage Location"
                      as={TextField}
                      fullWidth
                      sx={fieldSx}
                    />

                    <Button
                      variant="contained"
                      type="submit"
                      sx={{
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
                      Add Inventory
                    </Button>
                  </Stack>
                </Form>
              )}
            </Formik>
          </Paper>
          <Typography variant="h6" gutterBottom sx={{ color: "#fff", mb: 2 }}>
            Inventory List
          </Typography>

          {/* ---inventory-list-table--- */}

          <TableContainer
            component={Paper}
            sx={{
              overflowX: "auto",
              background: glassBg,
              backdropFilter: "blur(16px)",
              borderRadius: "18px",
              border: `1px solid ${glassBorder}`,
              boxShadow: glowCyan,
            }}
          >
            <Table sx={{ background: "transparent", color: "#fff" }}>
              <TableHead>
                <TableRow>
                  <TableCell sx={{ color: "#00e5ff" }}>Product</TableCell>
                  <TableCell sx={{ color: "#00e5ff" }}>Batch</TableCell>
                  <TableCell sx={{ color: "#00e5ff" }}>Expiry</TableCell>
                  <TableCell sx={{ color: "#00e5ff" }}>Qty</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {inventory.map((i, index) => (
                  <TableRow key={index}>
                    <TableCell
                      sx={{ color: "#fff", textTransform: "capitalize" }}
                    >
                      {i.product}
                    </TableCell>
                    <TableCell sx={{ color: "#fff" }}>{i.batch}</TableCell>
                    <TableCell sx={{ color: "#fff" }}>{i.expiry}</TableCell>
                    <TableCell sx={{ color: "#fff" }}>{i.quantity}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Container>
      </Box>
    </>
  );
};

export default Inventory;
