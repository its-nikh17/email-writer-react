import { useState } from "react";
import "./App.css";
import {
  Box,
  Button,
  Card,
  CardContent,
  CircularProgress,
  Container,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Snackbar,
  Alert,
  TextField,
  Typography,
} from "@mui/material";
import axios from "axios";

export default function App() {
  const [emailContent, setEmailContent] = useState("");
  const [tone, setTone] = useState("");
  const [generatedReply, setGeneratedReply] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const handleSubmit = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await axios.post(
        "https://email-writer-backend-lz6h.onrender.com/api/email/generate",
        {
          emailContent,
          tone,
        },
      );
      setGeneratedReply(
        typeof response.data === "string"
          ? response.data
          : JSON.stringify(response.data, null, 2),
      );
    } catch (e) {
      setError("Failed to generate email reply.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="md" sx={{ py: 6 }}>
      <Card
        sx={{
          bgcolor: "rgba(20,25,40,.82)",
          color: "white",
          borderRadius: 4,
          backdropFilter: "blur(14px)",
          border: "1px solid rgba(255,255,255,.08)",
          boxShadow: "0 20px 60px rgba(0,0,0,.45)",
        }}
      >
        <CardContent sx={{ p: 4 }}>
          <Typography variant="h3" fontWeight={700}>
            ✉️ Email Reply AI
          </Typography>
          <Typography color="grey.400" sx={{ mb: 4 }}>
            Generate polished replies using Gemini AI.
          </Typography>

          <TextField
            fullWidth
            multiline
            rows={8}
            label="Paste original email"
            value={emailContent}
            onChange={(e) => setEmailContent(e.target.value)}
            sx={{ mb: 3 }}
          />

          <FormControl fullWidth sx={{ mb: 3 }}>
            <InputLabel>Tone</InputLabel>
            <Select
              value={tone}
              label="Tone"
              onChange={(e) => setTone(e.target.value)}
            >
              <MenuItem value="">Default</MenuItem>
              <MenuItem value="professional">Professional</MenuItem>
              <MenuItem value="friendly">Friendly</MenuItem>
              <MenuItem value="casual">Casual</MenuItem>
            </Select>
          </FormControl>

          <Button
            fullWidth
            size="large"
            variant="contained"
            disabled={!emailContent || loading}
            onClick={handleSubmit}
            sx={{
              py: 1.5,
              borderRadius: 3,
              background: "linear-gradient(90deg,#6366f1,#8b5cf6)",
            }}
          >
            {loading ? (
              <CircularProgress size={24} color="inherit" />
            ) : (
              "Generate Reply"
            )}
          </Button>

          {error && (
            <Alert severity="error" sx={{ mt: 3 }}>
              {error}
            </Alert>
          )}

          {generatedReply && (
            <Box sx={{ mt: 4 }}>
              <Typography variant="h6" mb={2}>
                Generated Reply
              </Typography>
              <TextField
                fullWidth
                multiline
                rows={10}
                value={generatedReply}
                inputProps={{ readOnly: true }}
              />
              <Button
                variant="outlined"
                sx={{ mt: 2 }}
                onClick={() => {
                  navigator.clipboard.writeText(generatedReply);
                  setCopied(true);
                }}
              >
                Copy Reply
              </Button>
            </Box>
          )}
        </CardContent>
      </Card>

      <Snackbar
        open={copied}
        autoHideDuration={2000}
        onClose={() => setCopied(false)}
      >
        <Alert severity="success">Copied to clipboard!</Alert>
      </Snackbar>
    </Container>
  );
}
