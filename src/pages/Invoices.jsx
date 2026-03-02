import { useEffect, useState } from "react";
import {
  Container,
  Typography,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableContainer,
  TableBody,
  Paper,
  Box,
} from "@mui/material";
import axios from "axios";
import { useHistory } from "react-router-dom";
import getUser from "../utils/getUser";
import BASE_URL from "../utils/api";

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
  overflowX: "auto",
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

const Invoices = () => {
  const [invoices, setInvoices] = useState([]);
  const history = useHistory();

  // ---invoice-fetch [GET]---

  useEffect(() => {
    const user = getUser();
    const userId = user?.id;

    axios
      .get(`${BASE_URL}/invoice?userId=${userId}`)
      .then((res) => setInvoices(res.data.data || []))
      .catch((err) => console.error(err));
  }, []);

  return (
    <Box
      sx={{
        py: 2,
        minHeight: "87vh",
        backgroundColor: "#dddddd",
      }}
    >
      <Container maxWidth="lg">
        <Typography variant="h5" sx={{ mb: 3, color: "#000", fontWeight: 600 }}>
          Invoice History
        </Typography>

        <Paper
          sx={{
            p: 3,
            mb: 4,
            borderRadius: "18px",
          }}
        >
          {/* ---Invoice-list-table--- */}
          <TableContainer component={Paper} sx={tableContainerSx}>
            <Table sx={{ background: "transparent", color: "#fff" }}>
              <TableHead>
                <TableRow>
                  <TableCell sx={tableHeadCellSx}>Invoice No</TableCell>
                  <TableCell sx={tableHeadCellSx}>Customer Name</TableCell>
                  <TableCell sx={tableHeadCellSx}>Date</TableCell>
                  <TableCell sx={tableHeadCellSx}>Items</TableCell>
                  <TableCell sx={tableHeadCellSx}>Total (₹)</TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {invoices.length === 0 && (
                  <TableRow>
                    <TableCell
                      colSpan={5}
                      sx={{ color: "#000", textAlign: "center", py: 4 }}
                    >
                      No invoices found
                    </TableCell>
                  </TableRow>
                )}

                {invoices.map((inv, index) => (
                  <TableRow
                    key={inv._id}
                    hover
                    sx={tableRowSx}
                    onClick={() => history.push(`/invoices/${inv._id}`)}
                  >
                    <TableCell sx={tableBodyCellSx}>
                      {inv.invoiceNumber}
                    </TableCell>
                    <TableCell sx={tableBodyCellSx}>
                      {inv.customer?.name || "N/A"}
                    </TableCell>
                    <TableCell sx={tableBodyCellSx}>{inv.date}</TableCell>
                    <TableCell sx={tableBodyCellSx}>
                      {Array.isArray(inv.items) ? inv.items.length : 0}
                    </TableCell>
                    <TableCell sx={{ color: "#000", fontWeight: 600 }}>
                      ₹{inv.grandTotal}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>
      </Container>
    </Box>
  );
};

export default Invoices;
