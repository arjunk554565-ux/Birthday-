import { useRef, useState } from "react";
import { addUserPhotos, clearUserPhotos, useUserPhotos } from "../lib/userPhotos";

export default function PhotoUploader() {
  const inputRef = useRef(null);
  const photos = useUserPhotos();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const onFiles = async (e) => {
    const files = Array.from(e.target.files || []);
    e.target.value = "";
    if (files.length === 0) return;
    setBusy(true);
    setError("");
    try {
      await addUserPhotos(files);
    } catch (err) {
      setError(err.message || "Could not add the photos.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="photo-tool">
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        hidden
        onChange={onFiles}
      />
      <button
        type="button"
        className="photo-tool-btn"
        onClick={() => inputRef.current?.click()}
        disabled={busy}
      >
        <span aria-hidden="true">📷</span>
        {busy ? "Adding…" : photos.length > 0 ? "Change Photos" : "Add Photos"}
      </button>
      {photos.length > 0 && (
        <button
          type="button"
          className="photo-tool-clear"
          onClick={() => clearUserPhotos()}
          aria-label="Remove my photos"
          title="Remove my photos"
        >
          ✕
        </button>
      )}
      {error && (
        <p className="photo-tool-msg" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
