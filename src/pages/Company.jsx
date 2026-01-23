// ==src/pages/company.jsx==

import { useEffect, useState } from "react";
import {
  Container,
  Typography,
  Paper,
  TextField,
  Button,
  Box,
  Stack,
  Alert,
} from "@mui/material";
import axios from "axios";
import { useHistory } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa6";

const fieldSx = {
  "& .MuiInputBase-input": {
    color: "#1e293b",
    backgroundColor: "#ffffff",
    textTransform: "capitalize",
    fontSize: "14px",
  },

  "& .MuiOutlinedInput-root": {
    borderRadius: "6px",
    backgroundColor: "#ffffff",

    "& fieldset": {
      borderColor: "#cbd5e1",
    },

    "&:hover fieldset": {
      borderColor: "#64748b",
    },

    "&.Mui-focused fieldset": {
      borderColor: "#1e3a8a",
      borderWidth: "1.5px",
    },
  },

  "& .MuiInputLabel-root": {
    color: "#475569",
    fontSize: "13px",
  },

  "& .MuiInputLabel-root.Mui-focused": {
    color: "#1e3a8a",
  },

  "& select": {
    backgroundColor: "#ffffff",
    color: "#1e293b",
  },

  "& .MuiMenuItem-root": {
    fontSize: "14px",
    color: "#1e293b",
  },

  "& .MuiMenuItem-root.Mui-selected": {
    backgroundColor: "#e0e7ff",
  },

  "& .MuiMenuItem-root:hover": {
    backgroundColor: "#f1f5f9",
  },

  "& .MuiOutlinedInput-root.Mui-disabled fieldset": {
    borderColor: "#e2e8f0",
  },

  "& .MuiInputLabel-root.Mui-disabled": {
    color: "#94a3b8",
  },

  "& .MuiInputBase-input.Mui-disabled": {
    WebkitTextFillColor: "#94a3b8",
  },
};

const tableContainerSx = {
  backgroundColor: "#ffffff",
  borderRadius: "8px",
  border: "1px solid #e2e8f0",
  boxShadow: "none",
  overflow: "auto",
};

const tableHeadCellSx = {
  fontWeight: 600,
  fontSize: "13px",
  color: "#1e293b",
  backgroundColor: "#f8fafc",
  borderBottom: "1px solid #e2e8f0",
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

const actionBtnSx = {
  minWidth: "36px",
  height: "36px",
  borderRadius: "6px",
  boxShadow: "none",
};

const API = "https://generateapi.techsnack.online/api/profile";
const AUTH = { Authorization: "0xboU7GLQsRBYLkq" };

const Company = () => {
  const history = useHistory();

  const [profile, setProfile] = useState({
    _id: "",
    name: "",
    gst: "",
    email: "",
    phone: "",
    address: "",
  });

  const [success, setSuccess] = useState(false);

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

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    const { _id, ...payload } = profile;

    axios
      .patch(`${API}/${_id}`, payload, { headers: AUTH })
      .then(() => {
        setSuccess(true);
        setTimeout(() => setSuccess(false), 2500);
      })
      .catch(() => {});
  };

  return (
    <Box
      sx={{
        py: "60px",
        minHeight: "85vh",
        backgroundColor: "#dddddd",
      }}
    >
      <Container maxWidth="sm">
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

        <Typography variant="h5" sx={{ color: "#000", mb: 2 }}>
          Company Profile
        </Typography>

        <Paper
          sx={{
            p: 3,
            borderRadius: "18px",
          }}
        >
          <Stack spacing={2}>
            {success && <Alert severity="success">Profile Updated</Alert>}

            <TextField
              label="Company Name"
              name="name"
              value={profile.name}
              onChange={handleChange}
              fullWidth
              sx={fieldSx}
            />

            <TextField
              label="GST Number"
              name="gst"
              value={profile.gst}
              onChange={handleChange}
              fullWidth
              sx={fieldSx}
            />

            <TextField
              label="Email"
              name="email"
              value={profile.email}
              onChange={handleChange}
              fullWidth
              sx={fieldSx}
            />

            <TextField
              label="Phone"
              name="phone"
              value={profile.phone}
              onChange={handleChange}
              fullWidth
              sx={fieldSx}
            />

            <TextField
              label="Address"
              name="address"
              value={profile.address}
              onChange={handleChange}
              fullWidth
              multiline
              rows={3}
              sx={fieldSx}
            />

            <Button
              variant="contained"
              onClick={handleSave}
              sx={{
                mt: 2,
                fontWeight: 600,
                color: "#fff",
                backgroundColor: "#0f2a44",
              }}
            >
              Save Changes
            </Button>
          </Stack>
        </Paper>
      </Container>
    </Box>
  );
};

export default Company;
