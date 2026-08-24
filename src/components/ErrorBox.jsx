import "./ErrorBox.css";
import Alert from "@mui/material/Alert";

export default function ErrorBox({ onClose }) {
  return (
    <Alert
      className="error-box"
      variant="filled"
      severity="error"
      onClose={onClose}
    >
      City not found. Please try again.
    </Alert>
  );
}
