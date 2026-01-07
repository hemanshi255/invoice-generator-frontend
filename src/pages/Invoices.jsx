import { useContext } from "react";
import { AppContext } from "../context/AppContext";
import { useParams, useHistory } from "react-router-dom";
import {
  Container,
  Typography,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Paper,
  Button,
  Divider,
} from "@mui/material";
import Box from "@mui/material/Box";

const glassBg = "rgba(255,255,255,0.04)";
const glassBorder = "rgba(0,229,255,0.25)";
const glowCyan = "0 0 22px rgba(0,229,255,0.45)";
const glowTeal = "0 0 22px rgba(29,233,182,0.45)";

const Invoice = () => {
  const { invoices } = useContext(AppContext);
  const { index } = useParams();
  const history = useHistory();

  const invoice = invoices[index];

  if (!invoice) {
    return (
      <Typography sx={{ color: "#fff", p: 4 }}>Invoice not found</Typography>
    );
  }

  return (
    <Box
      sx={{
        py: "60px",
        background:
          "radial-gradient(circle at top, rgba(0,229,255,0.08), transparent 40%), #0b1220",
        minHeight: "87vh",
      }}
    >
      <Container maxWidth="md">
        <Button
          onClick={() => history.push("/invoices")}
          sx={{ mb: 2, color: "#00e5ff" }}
        >
          ← Back to Invoices
        </Button>

        <Paper
          sx={{
            p: 3,
            background: glassBg,
            backdropFilter: "blur(16px)",
            borderRadius: "18px",
            border: `1px solid ${glassBorder}`,
            boxShadow: glowTeal,
            color: "#fff",
          }}
        >
          {/* Header */}
          <Typography variant="h5" gutterBottom>
            Invoice #{invoice.invoiceNumber}
          </Typography>

          <Typography>
            <strong>Customer:</strong>{" "}
            <span style={{ textTransform: "capitalize" }}>
              {invoice.customer}
            </span>
          </Typography>

          <Typography>
            <strong>Date:</strong> {invoice.date}
          </Typography>

          <Divider sx={{ my: 2, background: "#1de9b6" }} />

          {/* Items Table */}
          <Table>
            <TableHead>
              <TableRow>
                <TableCell sx={{ color: "#00e5ff" }}>Product</TableCell>
                <TableCell sx={{ color: "#00e5ff" }}>Batch</TableCell>
                <TableCell sx={{ color: "#00e5ff" }}>Qty</TableCell>
                <TableCell sx={{ color: "#00e5ff" }}>Price</TableCell>
                <TableCell sx={{ color: "#00e5ff" }}>Tax %</TableCell>
                <TableCell sx={{ color: "#00e5ff" }}>Total</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {invoice.items.map((item, i) => (
                <TableRow key={i}>
                  <TableCell sx={{ color: "#fff" }}>
                    {item.productName}
                  </TableCell>
                  <TableCell sx={{ color: "#fff" }}>{item.batch}</TableCell>
                  <TableCell sx={{ color: "#fff" }}>{item.quantity}</TableCell>
                  <TableCell sx={{ color: "#fff" }}>₹{item.price}</TableCell>
                  <TableCell sx={{ color: "#fff" }}>{item.tax}%</TableCell>
                  <TableCell sx={{ color: "#fff" }}>₹{item.total}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          {/* Totals */}
          <Box sx={{ mt: 3, textAlign: "right" }}>
            <Typography>
              <strong>Sub Total:</strong> ₹
              {invoice.items.reduce((s, i) => s + i.total, 0)}
            </Typography>

            <Typography variant="h6" sx={{ mt: 1 }}>
              <strong>Grand Total:</strong> ₹
              {invoice.items.reduce((s, i) => s + i.total, 0)}
            </Typography>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
};

export default Invoice;
