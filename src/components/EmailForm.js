import React, { useState } from "react";
import {
  TextField,
  Button,
  Container,
  Typography,
  Box,
  Paper,
} from "@mui/material";

const emptyForm = { senderEmail: "", subject: "", message: "" };

const EmailForm = () => {
  const [formData, setFormData] = useState(emptyForm);
  const [sending, setSending] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (!response.ok) {
        const { error } = await response.json().catch(() => ({}));
        throw new Error(error || "The message could not be sent.");
      }
      alert("Email sent successfully!");
      setFormData(emptyForm);
    } catch (err) {
      alert(err.message);
    } finally {
      setSending(false);
    }
  };

  return (
    <Container maxWidth="sm">
      <Box mt={5}>
        <Paper
          sx={{
            padding: 3,
            borderRadius: 1,
            backgroundColor: "#424242", // Dark background for contrast
          }}
          // elevation={3}
        >
          <Typography variant="h4" gutterBottom sx={{ color: "#ffffff" }}>
            Send Email
          </Typography>
          <form onSubmit={handleSubmit}>
            <TextField
              fullWidth
              sx={{
                marginBottom: 2,
                "& .MuiInputBase-root": {
                  color: "#ffffff",
                },
                "& .MuiInputLabel-root": {
                  color: "#ffffff",
                },
                "& .MuiOutlinedInput-root": {
                  "& fieldset": {
                    borderColor: "#ffffff",
                  },
                  "&:hover fieldset": {
                    borderColor: "#ffffff",
                  },
                  "&.Mui-focused fieldset": {
                    borderColor: "#ffffff",
                  },
                },
              }}
              label="Your Email"
              name="senderEmail"
              type="email"
              value={formData.senderEmail}
              onChange={handleChange}
              required
            />
            <TextField
              fullWidth
              sx={{
                marginBottom: 2,
                "& .MuiInputBase-root": {
                  color: "#ffffff",
                },
                "& .MuiInputLabel-root": {
                  color: "#ffffff",
                },
                "& .MuiOutlinedInput-root": {
                  "& fieldset": {
                    borderColor: "#ffffff",
                  },
                  "&:hover fieldset": {
                    borderColor: "#ffffff",
                  },
                  "&.Mui-focused fieldset": {
                    borderColor: "#ffffff",
                  },
                },
              }}
              label="Subject"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              required
            />
            <TextField
              fullWidth
              sx={{
                marginBottom: 2,
                "& .MuiInputBase-root": {
                  color: "#ffffff",
                },
                "& .MuiInputLabel-root": {
                  color: "#ffffff",
                },
                "& .MuiOutlinedInput-root": {
                  "& fieldset": {
                    borderColor: "#ffffff",
                  },
                  "&:hover fieldset": {
                    borderColor: "#ffffff",
                  },
                  "&.Mui-focused fieldset": {
                    borderColor: "#ffffff",
                  },
                },
              }}
              label="Message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              multiline
              rows={4}
              required
            />
            <Button
              type="submit"
              variant="contained"
              color="primary"
              fullWidth
              disabled={sending}
              sx={{ marginTop: 2 }}
            >
              Send Email
            </Button>
          </form>
        </Paper>
      </Box>
    </Container>
  );
};

export default EmailForm;
