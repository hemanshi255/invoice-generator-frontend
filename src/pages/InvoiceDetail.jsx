// src/pages/InvoiceDetail.jsx

import { useEffect, useState, useRef } from "react";
import { useParams, useHistory } from "react-router-dom";
import {
  Container,
  Typography,
  Paper,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Divider,
  Box,
  Button,
} from "@mui/material";
import axios from "axios";
import { FaArrowLeft } from "react-icons/fa6";
import { TableContainer } from "@mui/material";
import Stack from "@mui/material/Stack";
import { GoDotFill } from "react-icons/go";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

const API = "https://generateapi.techsnack.online/api";

const glassBg = "rgba(255,255,255,0.04)";
const glassBorder = "rgba(0,229,255,0.25)";
const glowCyan = "0 0 22px rgba(0,229,255,0.45)";
const glowTeal = "0 0 22px rgba(29,233,182,0.45)";

const InvoiceDetail = () => {
  const invoiceRef = useRef();

  const downloadPDF = async () => {
    const element = invoiceRef.current;

    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
    });

    const imgData = canvas.toDataURL("image/png");

    const pdf = new jsPDF("p", "mm", "a4");

    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

    pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);

    pdf.save(`Invoice-${invoice.invoiceNumber}.pdf`);
  };

  const { id } = useParams();
  const history = useHistory();

  const [invoice, setInvoice] = useState(null);
  const [customers, setCustomers] = useState([]);
  const [products, setProducts] = useState([]);
  const [profile, setProfile] = useState([]);

  // --profile-fetch---

  useEffect(() => {
    axios
      .get("https://generateapi.techsnack.online/api/profile", {
        headers: {
          Authorization: "0xboU7GLQsRBYLkq",
        },
      })
      .then((res) => {
        setProfile(res.data.Data[0]);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    // ---invoiced-fetch---

    axios
      .get(`${API}/invoiced`, {
        headers: { Authorization: "0xboU7GLQsRBYLkq" },
      })
      .then((res) => {
        const data = res.data.Data || [];
        const foundInvoice = data.find((inv) => inv._id === id);
        setInvoice(foundInvoice);
      });

    //  ---customers-fetch---

    axios
      .get(`${API}/customers`, {
        headers: { Authorization: "0xboU7GLQsRBYLkq" },
      })
      .then((res) => setCustomers(res.data.Data || []));

    // ---products-fetch---

    axios
      .get(`${API}/products`, {
        headers: { Authorization: "0xboU7GLQsRBYLkq" },
      })
      .then((res) => setProducts(res.data.Data || []));
  }, [id]);

  if (!invoice) {
    return (
      <Container sx={{ py: 6 }}>
        <Typography sx={{ color: "#fff" }}>Invoice not found</Typography>
      </Container>
    );
  }

  const items =
    typeof invoice.items === "string"
      ? JSON.parse(invoice.items)
      : invoice.items;

  // ---find-customer---

  const customer =
    typeof invoice.customer === "object"
      ? invoice.customer
      : customers.find(
          (c) => c._id?.toString() === invoice.customer?.toString()
        );

  // ---find-product---

  const getProduct = (name) => products.find((p) => p.name === name);

  // ---total---

  const grandTotal = items.reduce(
    (sum, item) => sum + Number(item.total || 0),
    0
  );

  return (
    <Box
      sx={{
        py: "60px",
        minHeight: "87vh",
        background:
          "radial-gradient(circle at top, rgba(0,229,255,0.08), transparent 40%), #0b1220",
      }}
    >
      <Container maxWidth="md">
        <Button
          variant="contained"
          onClick={() => history.push("/dashboard")}
          sx={{
            fontWeight: 600,
            color: "#000",
            mb: 2,
            background: "linear-gradient(90deg, #00e5ff, #1de9b6)",
            "&:hover": {
              background: "linear-gradient(90deg, #1de9b6, #00e5ff)",
            },
          }}
        >
          <FaArrowLeft style={{ marginRight: "10px" }} />
          Back to Dashboard
        </Button>

        <Typography variant="h5" sx={{ color: "#fff", mb: 3 }}>
          Invoice Details
        </Typography>

        <Paper
          ref={invoiceRef}
          sx={{
            p: 4,
            background: glassBg,
            backdropFilter: "blur(16px)",
            borderRadius: "18px",
            border: `1px solid ${glassBorder}`,
            boxShadow: glowTeal,
            color: "#fff",
          }}
        >
          {/* --company-detail--- */}

          <Box
            sx={{
              mb: 3,
              display: "flex",
              flexDirection: "column",
              gap: "5px",
              textAlign: "center",
            }}
          >
            <Typography
              variant="h5"
              sx={{
                color: "#1de9b6",
                mb: 1,
                textDecoration: "underline",
                textDecorationColor: "#1de9b6",
              }}
            >
              {profile.name}
            </Typography>

            <Stack spacing={1}>
              <Stack direction="row" sx={{ justifyContent: "space-between" }}>
                <Typography sx={{ color: "#888888" }}>
                  <strong style={{ color: "#00e5ff" }}>GST : </strong>
                  {profile.gst}
                </Typography>
                <Typography sx={{ color: "#888888" }}>
                  <strong style={{ color: "#00e5ff" }}>Email : </strong>
                  {profile.email}
                </Typography>
              </Stack>
              <Stack direction="row" sx={{ justifyContent: "space-between" }}>
                <Typography sx={{ color: "#888888" }}>
                  <strong style={{ color: "#00e5ff" }}>Phone : </strong>
                  {profile.phone}
                </Typography>
                <Typography sx={{ color: "#888888" }}>
                  <strong style={{ color: "#00e5ff" }}>Address : </strong>
                  {profile.address}
                </Typography>
              </Stack>
            </Stack>
          </Box>

          <Divider sx={{ my: 1.5, backgroundColor: "#888888" }} />
          <Divider sx={{ my: 1.5, backgroundColor: "#888888" }} />

          {/* ---Inv no. & date--- */}

          <Box sx={{ mb: 3 }}>
            <Typography sx={{ color: "#888888" }}>
              <strong style={{ color: "#00e5ff" }}>Invoice No:</strong>{" "}
              {invoice.invoiceNumber}
            </Typography>
            <Typography sx={{ color: "#888888" }}>
              <strong style={{ color: "#00e5ff" }}>Date:</strong> {invoice.date}
            </Typography>
          </Box>

          <Divider sx={{ my: 1.5, backgroundColor: "#888888" }} />
          <Divider sx={{ my: 1.5, backgroundColor: "#888888" }} />

          {/* ---customer-detail--- */}

          <Box
            sx={{
              mb: 3,
              display: "flex",
              flexDirection: "column",
              gap: "5px",
            }}
          >
            <Typography
              variant="h5"
              sx={{
                color: "#1de9b6",
                mb: 1,
                textDecorationColor: "#1de9b6",
              }}
            >
              Customer Details
            </Typography>

            <Stack spacing={1}>
              <Typography sx={{ color: "#888888" }}>
                <strong style={{ color: "#00e5ff" }}>Name : </strong>
                {customer?.name || "N/A"}
              </Typography>
              <Typography sx={{ color: "#888888" }}>
                <strong style={{ color: "#00e5ff" }}>Organization : </strong>
                {customer?.organization || "-"}
              </Typography>
              <Typography sx={{ color: "#888888" }}>
                <strong style={{ color: "#00e5ff" }}>Phone : </strong>
                {customer?.phone || "-"}
              </Typography>
              <Typography sx={{ color: "#888888" }}>
                <strong style={{ color: "#00e5ff" }}>GST : </strong>
                {customer?.gst || "-"}
              </Typography>
            </Stack>
          </Box>

          <Divider sx={{ my: 1.5, backgroundColor: "#888888" }} />
          <Divider sx={{ my: 1.5, backgroundColor: "#888888" }} />

          {/* ---product-detail--- */}
          <Box sx={{ mb: 4 }}>
            <Typography
              variant="h5"
              sx={{
                color: "#1de9b6",
                mb: 1,
                textDecorationColor: "#1de9b6",
              }}
            >
              Invoice Items
            </Typography>
            <Divider sx={{ my: 1 }} />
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
                    <TableCell sx={{ color: "#00e5ff" }}>Qty</TableCell>
                    <TableCell sx={{ color: "#00e5ff" }}>Price</TableCell>
                    <TableCell sx={{ color: "#00e5ff" }}>Total</TableCell>
                  </TableRow>
                </TableHead>

                <TableBody>
                  {items.map((item, i) => (
                    <TableRow key={i}>
                      <TableCell sx={{ color: "#888888" }}>
                        {item.product}
                      </TableCell>
                      <TableCell sx={{ color: "#888888" }}>
                        {item.batch}
                      </TableCell>
                      <TableCell sx={{ color: "#888888" }}>
                        {item.quantity}
                      </TableCell>
                      <TableCell sx={{ color: "#888888" }}>
                        ₹{item.price}
                      </TableCell>
                      <TableCell sx={{ color: "#888888" }}>
                        ₹{item.total}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Box>

          <Divider sx={{ my: 1.5, backgroundColor: "#888888" }} />
          <Divider sx={{ my: 1.5, backgroundColor: "#888888" }} />

          {/* ---grand-total--- */}

          <Box sx={{ mt: 2, mb: 2, textAlign: "right" }}>
            <Typography variant="h6" sx={{ color: "#888888" }}>
              <strong style={{ color: "#1de9b6" }}>Grand Total:</strong> ₹
              {grandTotal}
            </Typography>
          </Box>

          <Divider sx={{ my: 1.5, backgroundColor: "#888888" }} />
          <Divider sx={{ my: 1.5, backgroundColor: "#888888" }} />

          {/* ---safety-notes--- */}

          <Box sx={{ mt: 4 }}>
            <Typography
              variant="h5"
              sx={{
                color: "#1de9b6",
                mb: 1,
                textDecorationColor: "#1de9b6",
              }}
            >
              Safety Notes
            </Typography>

            {items.map((item, i) => {
              const product = getProduct(item.product);
              return (
                <Box sx={{ display: "flex", gap: "2px", alignItems: "center" }}>
                  <GoDotFill style={{ color: "#888888" }} />

                  <Typography key={i} sx={{ color: "#888888" }}>
                    <strong style={{ color: "#00e5ff" }}>
                      {item.product} :
                    </strong>{" "}
                    {product?.safetyNotes || "No special instructions"}
                  </Typography>
                </Box>
              );
            })}
          </Box>
        </Paper>

        <Button
          variant="contained"
          onClick={downloadPDF}
          sx={{
            mt: 3,
            ml: 2,
            fontWeight: 600,
            color: "#000",
            background: "linear-gradient(90deg, #1de9b6, #00e5ff)",
            "&:hover": {
              background: "linear-gradient(90deg, #00e5ff, #1de9b6)",
            },
          }}
        >
          Download PDF
        </Button>
      </Container>
    </Box>
  );
};

export default InvoiceDetail;
