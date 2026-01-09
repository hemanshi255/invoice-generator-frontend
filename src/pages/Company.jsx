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

/* ================= THEME ================= */
const glassBg = "rgba(255,255,255,0.04)";
const glassBorder = "rgba(0,229,255,0.25)";
const glowTeal = "0 0 22px rgba(29,233,182,0.45)";

const fieldSx = {
  "& .MuiInputBase-input": { color: "#d1d0d0ff" },
  "& .MuiOutlinedInput-root": {
    borderRadius: "12px",
    "& fieldset": { borderColor: "#1de9b6" },
    "&:hover fieldset": { borderColor: "#1de9b6" },
    "&.Mui-focused fieldset": { borderColor: "#00e5ff" },
  },
  "& .MuiInputLabel-root": { color: "#00e5ff" },
  "& .MuiInputLabel-root.Mui-focused": { color: "#1de9b6" },
};

const API = "https://generateapi.techsnack.online/api/profile";
const AUTH = { Authorization: "0xboU7GLQsRBYLkq" };

const CompanyProfile = () => {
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

  /* ================= GET PROFILE ================= */
  useEffect(() => {
    axios
      .get(API, { headers: AUTH })
      .then((res) => {
        setProfile(res.data.Data[0]); // API gives array
      })
      .catch(() => {});
  }, []);

  /* ================= HANDLE CHANGE ================= */
  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  /* ================= SAVE (PATCH) ================= */
  const handleSave = () => {
    const { _id, ...payload } = profile; // PATCH only fields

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
        background:
          "radial-gradient(circle at top, rgba(0,229,255,0.08), transparent 40%), #0b1220",
      }}
    >
      <Container maxWidth="sm">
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

        <Typography variant="h5" sx={{ color: "#fff", mb: 2 }}>
          Company Profile
        </Typography>

        <Paper
          sx={{
            p: 3,
            background: glassBg,
            backdropFilter: "blur(16px)",
            borderRadius: "18px",
            border: `1px solid ${glassBorder}`,
            boxShadow: glowTeal,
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
                background: "linear-gradient(135deg, #1de9b6, #00e5ff)",
                color: "#000",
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

export default CompanyProfile;
