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

const tableHeadCellSx = {
  fontWeight: 600,
  fontSize: "13px",
  color: "#1e293b",
  backgroundColor: "#f8fafc",
  borderBottom: "1px solid #e2e8f0",
};

const tableContainerSx = {
  backgroundColor: "#ffffff",
  borderRadius: "8px",
  border: "1px solid #e2e8f0",
  boxShadow: "none",
  overflow: "auto",
};

const tableBodyCellSx = {
  fontSize: "14px",
  color: "#334155",
  borderBottom: "1px solid #f1f5f9",
  textTransform: "capitalize",
};

const tableRowSx = {
  "&:hover": {
    backgroundColor: "#f8fafc",
  },
};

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
      .get(`http://localhost:3000/invoice/${id}`)
      .then((res) => {
        setInvoice(res.data.data || res.data);
      })
      .catch((err) => console.error(err));
  }, [id]);

  useEffect(() => {
    axios
      .get("http://localhost:3000/company")
      .then((res) => {
        setProfile(res.data.data || {});
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    //  ---customers-fetch---

    axios
      .get("http://localhost:3000/customer")
      .then((res) => setCustomers(res.data.data || []))
      .catch(() => {});

    // ---products-fetch---

    axios
      .get("http://localhost:3000/product")
      .then((res) => setProducts(res.data.data || []))
      .catch(() => {});
  }, [id]);

  if (!invoice) {
    return (
      <Container sx={{ py: 6 }}>
        <Typography sx={{ color: "#000" }}>Invoice not found</Typography>
      </Container>
    );
  }

  const items = invoice.items || [];

  // ---find-customer---

  const customer =
    typeof invoice.customer === "object"
      ? invoice.customer
      : customers.find(
          (c) => c._id?.toString() === invoice.customer?.toString(),
        );

  // ---find-product---

  const getProduct = (product) => product;

  // ---total---

  const grandTotal = items.reduce(
    (sum, item) => sum + Number(item.total || 0),
    0,
  );

  return (
    <Box
      sx={{
        py: "60px",
        minHeight: "87vh",
        backgroundColor: "#dddddd",
      }}
    >
      <Container maxWidth="md">
        <Button
          variant="contained"
          onClick={() => history.push("/dashboard")}
          sx={{
            fontWeight: 600,

            mb: 2,
            color: "#fff",
            backgroundColor: "#0f2a44",
          }}
        >
          <FaArrowLeft style={{ marginRight: "10px" }} />
          Back to Dashboard
        </Button>

        <Typography variant="h5" sx={{ color: "#000", mb: 3 }}>
          Invoice Details
        </Typography>

        <Paper
          ref={invoiceRef}
          sx={{
            p: 3,
            mb: 4,
            borderRadius: "18px",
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
                color: "#000",
                mb: 1,
                textDecoration: "underline",
                textDecorationColor: "#000",
              }}
            >
              {profile.name}
            </Typography>

            <Stack spacing={1}>
              <Stack
                direction={{ xs: "column", sm: "row" }}
                spacing={1}
                sx={{
                  justifyContent: "space-between",
                  alignItems: { xs: "flex-start", sm: "center" },
                }}
              >
                <Typography sx={{ color: "#888888" }}>
                  <strong style={{ color: "#000" }}>GST : </strong>
                  {profile.gst}
                </Typography>
                <Typography sx={{ color: "#888888" }}>
                  <strong style={{ color: "#000" }}>Email : </strong>
                  {profile.email}
                </Typography>
              </Stack>
              <Stack
                direction={{ xs: "column", sm: "row" }}
                spacing={1}
                sx={{
                  justifyContent: "space-between",
                  alignItems: { xs: "flex-start", sm: "center" },
                }}
              >
                <Typography sx={{ color: "#888888" }}>
                  <strong style={{ color: "#000" }}>Phone : </strong>
                  {profile.phone}
                </Typography>
                <Typography sx={{ color: "#888888" }}>
                  <strong style={{ color: "#000" }}>Address : </strong>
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
              <strong style={{ color: "#000" }}>Invoice No:</strong>{" "}
              {invoice.invoiceNumber}
            </Typography>
            <Typography sx={{ color: "#888888" }}>
              <strong style={{ color: "#000" }}>Date:</strong> {invoice.date}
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
                color: "#000",
                mb: 1,
                textDecorationColor: "#000",
              }}
            >
              Customer Details
            </Typography>

            <Stack spacing={1}>
              <Typography sx={{ color: "#888888" }}>
                <strong style={{ color: "#000" }}>Name : </strong>
                {customer?.name || "N/A"}
              </Typography>
              <Typography sx={{ color: "#888888" }}>
                <strong style={{ color: "#000" }}>Organization : </strong>
                {customer?.organization || "-"}
              </Typography>
              <Typography sx={{ color: "#888888" }}>
                <strong style={{ color: "#000" }}>Phone : </strong>
                {customer?.phone || "-"}
              </Typography>
              <Typography sx={{ color: "#888888" }}>
                <strong style={{ color: "#000" }}>GST : </strong>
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
                color: "#000",
                mb: 1,
                textDecorationColor: "#000",
              }}
            >
              Invoice Items
            </Typography>
            <Divider sx={{ my: 1 }} />
            <TableContainer
              component={Paper}
              sx={{
                tableContainerSx,
              }}
            >
              <Table sx={{ background: "transparent", color: "#fff" }}>
                <TableHead>
                  <TableRow>
                    <TableCell sx={tableHeadCellSx}>Product</TableCell>
                    <TableCell sx={tableHeadCellSx}>Batch</TableCell>
                    <TableCell sx={tableHeadCellSx}>Qty</TableCell>
                    <TableCell sx={tableHeadCellSx}>Price</TableCell>
                    <TableCell sx={tableHeadCellSx}>Total</TableCell>
                  </TableRow>
                </TableHead>

                <TableBody>
                  {items.map((item, i) => (
                    <TableRow key={i} sx={tableRowSx}>
                      <TableCell sx={{ color: "#888888" }}>
                        {item.product?.name || "N/A"}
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
              <strong style={{ color: "#000" }}>Grand Total:</strong> ₹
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
                color: "#000",
                mb: 1,
                textDecorationColor: "#000",
              }}
            >
              Safety Notes
            </Typography>

            {items.map((item, i) => {
              const product = item.product;
              return (
                <Box sx={{ display: "flex", gap: "2px", alignItems: "center" }}>
                  <GoDotFill style={{ color: "#888888" }} />

                  <Typography key={i} sx={{ color: "#888888" }}>
                    <strong style={{ color: "#000" }}>
                      {" "}
                      {item.product?.name || "Product"} :
                    </strong>{" "}
                    {item.product?.safetyNotes || "No special instructions"}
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
            color: "#fff",
            backgroundColor: "#0f2a44",
          }}
        >
          Download PDF
        </Button>
      </Container>
    </Box>
  );
};

export default InvoiceDetail;
