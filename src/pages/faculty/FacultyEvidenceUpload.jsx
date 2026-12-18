
import { useEffect, useRef, useState } from "react";

const MAX_FILE_SIZE = 25 * 1024 * 1024;

const ALLOWED_TYPES = [
  "application/pdf",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "image/jpeg",
  "image/png",
];

const DEFAULT_INDICATOR = "Area I · 1.A.6";

export default function FacultyEvidenceUpload() {
  const fileInputRef = useRef(null);
  const cameraInputRef = useRef(null);

  const [file, setFile] = useState(null);
  const [title, setTitle] = useState("");
  const [indicator, setIndicator] = useState(DEFAULT_INDICATOR);
  const [validUntil, setValidUntil] = useState("");
  const [dragging, setDragging] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);

  // Revoke the previous preview URL when it changes or the component unmounts.
  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  const clearSelectedFile = () => {
    setFile(null);
    setPreviewUrl(null);
  };

  const validateFile = (selectedFile) => {
    setMessage(null);

    if (!selectedFile) return;

    if (!ALLOWED_TYPES.includes(selectedFile.type)) {
      setMessage({
        type: "error",
        text: "Unsupported file. Please select PDF, DOCX, JPG, or PNG.",
      });
      return;
    }

    if (selectedFile.size > MAX_FILE_SIZE) {
      setMessage({
        type: "error",
        text: "File exceeds the maximum allowed size of 25 MB.",
      });
      return;
    }

    const newPreviewUrl =
      selectedFile.type === "application/pdf" ||
      selectedFile.type.startsWith("image/")
        ? URL.createObjectURL(selectedFile)
        : null;

    setPreviewUrl(newPreviewUrl);
    setFile(selectedFile);

    if (!title) {
      setTitle(selectedFile.name.replace(/\.[^/.]+$/, ""));
    }
  };

  const handleFileChange = (event) => {
    validateFile(event.target.files?.[0]);
    event.target.value = "";
  };

  const handleDrop = (event) => {
    event.preventDefault();
    setDragging(false);
    validateFile(event.dataTransfer.files?.[0]);
  };

  const resetForm = () => {
    clearSelectedFile();
    setTitle("");
    setIndicator(DEFAULT_INDICATOR);
    setValidUntil("");
    setMessage(null);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }

    if (cameraInputRef.current) {
      cameraInputRef.current.value = "";
    }
  };

  
const handleSubmit = async (event) => {
  event.preventDefault();
  setMessage(null);

  if (!file) {
    setMessage({
      type: "error",
      text: "Please select an evidence file first.",
    });
    return;
  }

  if (!title.trim() || !indicator.trim()) {
    setMessage({
      type: "error",
      text: "Document title and area/indicator are required.",
    });
    return;
  }

  try {
    setLoading(true);

    const uploadedRecord = {
      id: Date.now(),
      title: title.trim(),
      filename: file.name,
      area: indicator.includes("·")
        ? indicator.split("·")[0].trim()
        : "Unassigned Area",
      indicator: indicator.trim(),
      type: file.name.split(".").pop().toUpperCase(),
      date: new Date().toISOString().slice(0, 10),
      status: "Submitted",
      description: "Evidence uploaded by CBIT faculty.",
    };

    const existingRecords = JSON.parse(
      localStorage.getItem("arcmsFacultyEvidence") || "[]"
    );

    localStorage.setItem(
      "arcmsFacultyEvidence",
      JSON.stringify([...existingRecords, uploadedRecord])
    );

    resetForm();

    setMessage({
      type: "success",
      text: "Evidence uploaded successfully to your Evidence Library!",
    });
  } catch (error) {
    console.error("Evidence upload failed:", error);

    setMessage({
      type: "error",
      text: "Unable to save evidence details. Please try again.",
    });
  } finally {
    setLoading(false);
  }
};


  return (
    <div className="evidence-upload-page">
      <div className="evidence-page-heading">
        <div>
          <span>BSIT-DS / UPLOAD & CAPTURE</span>
          <h2>Upload &amp; Capture Evidence</h2>
          <p>
            BSIT-DS · Area I · Upload accreditation supporting documents.
          </p>
        </div>
      </div>

      <div className="evidence-upload-tabs">
        <button type="button" className="selected">
          Digital file upload
        </button>

        <button
          type="button"
          onClick={() => cameraInputRef.current?.click()}
        >
          Live camera capture
        </button>

        <input
          ref={cameraInputRef}
          type="file"
          accept="image/jpeg,image/png"
          capture="environment"
          hidden
          onChange={handleFileChange}
        />
      </div>

      <form onSubmit={handleSubmit}>
        <div className="evidence-upload-grid">
          <section className="evidence-upload-card">
            <h3>Choose evidence file</h3>

            <div className="evidence-file-note">
              PDF, DOCX, JPG, or PNG · Maximum 25 MB
            </div>

            <div
              className={`evidence-dropzone ${
                dragging ? "dragging" : ""
              }`}
              onDragOver={(event) => {
                event.preventDefault();
                setDragging(true);
              }}
              onDragLeave={() => setDragging(false)}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              role="button"
              tabIndex={0}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  fileInputRef.current?.click();
                }
              }}
            >
              <span className="evidence-upload-icon">↑</span>
              <strong>Click to browse or drag and drop</strong>
              <span>
                Choose your accreditation evidence document.
              </span>

              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,.docx,.jpg,.jpeg,.png"
                hidden
                onChange={handleFileChange}
              />
            </div>

            {file && (
              <div className="evidence-selected-file">
                <div>
                  <strong>{file.name}</strong>
                  <span>
                    {(file.size / (1024 * 1024)).toFixed(2)} MB
                  </span>
                </div>

                <button
                  type="button"
                  onClick={clearSelectedFile}
                  aria-label="Remove selected file"
                >
                  Remove
                </button>
              </div>
            )}

            <div className="evidence-form-fields">
              <label htmlFor="evidence-indicator">
                Area & indicator
              </label>

              <input
                id="evidence-indicator"
                value={indicator}
                onChange={(event) => setIndicator(event.target.value)}
                required
              />

              <label htmlFor="evidence-title">
                Document title
              </label>

              <input
                id="evidence-title"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                placeholder="Enter document title"
                required
              />

              <label htmlFor="evidence-valid-until">
                Valid until
              </label>

              <input
                id="evidence-valid-until"
                type="date"
                value={validUntil}
                onChange={(event) => setValidUntil(event.target.value)}
              />
            </div>

            {message && (
              <div
                className={`evidence-message ${message.type}`}
                role="status"
              >
                {message.text}
              </div>
            )}

            <div className="evidence-upload-actions">
              <button type="submit" disabled={loading}>
                {loading ? "Uploading..." : "Upload evidence"}
              </button>

              <button
                type="button"
                onClick={resetForm}
                disabled={loading}
              >
                Clear
              </button>
            </div>
          </section>

          <section className="evidence-preview-card">
            <h3>Evidence preview</h3>

            {file ? (
              file.type === "application/pdf" ? (
                <iframe
                  src={previewUrl}
                  title="PDF evidence preview"
                  className="evidence-preview-frame"
                />
              ) : file.type.startsWith("image/") ? (
                <img
                  src={previewUrl}
                  alt="Selected evidence preview"
                  className="evidence-preview-image"
                />
              ) : (
                <div className="evidence-preview-empty">
                  <strong>DOCX document selected</strong>
                  <p>
                    Document preview requires a document preview
                    service or backend conversion.
                  </p>
                  <span>{file.name}</span>
                </div>
              )
            ) : (
              <div className="evidence-preview-empty">
                <strong>No document selected</strong>
                <p>
                  Your selected evidence will appear here before upload.
                </p>
              </div>
            )}
          </section>
        </div>
      </form>
    </div>
  );
}
