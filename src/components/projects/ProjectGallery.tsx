
import { useEffect, useRef, useState } from "react";
import * as pdfjsLib from "pdfjs-dist";

import pdfWorker from "pdfjs-dist/build/pdf.worker.min.mjs?url";

// Configure PDF.js worker for Vite
pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorker;

interface GalleryImage {
  type?: "image";
  src: string;
  title: string;
  description?: string;
}

interface GalleryVideo {
  type: "video";
  src: string;
  title: string;
  description?: string;
  poster?: string;
  mimeType?: string;
}

interface GalleryPDF {
  type: "pdf";
  src: string;
  title: string;
  description?: string;
  thumbnail?: string;
}

type GalleryItem = GalleryImage | GalleryVideo | GalleryPDF;

interface ProjectGalleryProps {
  images: GalleryItem[];
}

interface PDFThumbnailProps {
  src: string;
  title: string;
}

// Render the actual first page of a PDF onto a canvas
const PDFThumbnail = ({ src, title }: PDFThumbnailProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    let cancelled = false;

    // Keep cancellation functions without incorrectly restricting
    // the PDF.js loading and rendering task types.
    let cancelRender: (() => void) | undefined;

    let destroyLoadingTask: (() => Promise<void>) | undefined;

    const renderFirstPage = async () => {
      try {
        setHasError(false);

        // Load PDF using DocumentInitParameters
        const loadingTask = pdfjsLib.getDocument({
          url: src,
        });

        destroyLoadingTask = () => loadingTask.destroy();

        const pdf = await loadingTask.promise;

        if (cancelled) return;

        // Get only the first page
        const page = await pdf.getPage(1);

        if (cancelled) return;

        // Set rendering scale
        const viewport = page.getViewport({
          scale: 1.5,
        });

        const canvas = canvasRef.current;

        if (!canvas) return;

        const context = canvas.getContext("2d");

        if (!context) {
          throw new Error("Unable to create PDF canvas context.");
        }

        // Support high-resolution displays
        const outputScale = Math.min(
          window.devicePixelRatio || 1,
          2
        );

        canvas.width = Math.floor(
          viewport.width * outputScale
        );

        canvas.height = Math.floor(
          viewport.height * outputScale
        );

        // Render the actual first PDF page
        const renderTask = page.render({
          canvas: canvas,
          canvasContext: context,
          viewport,
          transform: outputScale !== 1
            ? [
                outputScale,
                0,
                0,
                outputScale,
                0,
                0,
              ]
            : undefined,
        });

        // Preserve the ability to cancel rendering
        cancelRender = () => renderTask.cancel();

        // Wait for PDF rendering to finish
        await renderTask.promise;

      } catch (error) {
        if (!cancelled) {
          console.error(
            `Unable to render PDF preview: ${title}`,
            error
          );

          setHasError(true);
        }
      }
    };

    void renderFirstPage();

    return () => {
      cancelled = true;

      cancelRender?.();

      void destroyLoadingTask?.();
    };
  }, [src, title]);

  // Fallback if PDF rendering fails
  if (hasError) {
    return (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          width: "100%",
          height: "100%",
          background: "#fff",
          gap: "12px",
        }}
      >
        <span style={{ fontSize: "3rem" }}>
          📄
        </span>

        <strong>PDF Preview Unavailable</strong>

        <span style={{ color: "#666", fontSize: "0.9rem" }}>
          Click to open the full presentation
        </span>
      </div>
    );
  }

  return (
    <canvas
      ref={canvasRef}
      aria-label={`${title}, first page`}
      style={{
        display: "block",
        width: "auto",
        height: "auto",
        maxWidth: "100%",
        maxHeight: "100%",
        objectFit: "contain",
        background: "#fff",
      }}
    />
  );
};

const ProjectGallery = ({ images }: ProjectGalleryProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isExpanded, setIsExpanded] = useState(false);

  // Allow the Escape key to close expanded media
  useEffect(() => {
    if (!isExpanded) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsExpanded(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isExpanded]);

  // No gallery items
  if (images.length === 0) {
    return null;
  }

  const currentItem = images[currentIndex];

  const previousImage = () => {
    setCurrentIndex(
      (currentIndex - 1 + images.length) % images.length
    );
  };

  const nextImage = () => {
    setCurrentIndex(
      (currentIndex + 1) % images.length
    );
  };

  const closeExpandedMedia = () => {
    setIsExpanded(false);
  };

  return (
    <div className="project-gallery">

      {/* Gallery Media */}
      <div className="project-gallery-image-container">

        <button
          type="button"
          className="project-gallery-button project-gallery-button-left"
          onClick={previousImage}
          aria-label="Previous gallery item"
        >
          ←
        </button>

        {/* Image */}
        {(!currentItem.type || currentItem.type === "image") && (
          <button
            type="button"
            onClick={() => setIsExpanded(true)}
            aria-label={`View ${currentItem.title}`}
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              width: "100%",
              maxWidth: "900px",
              padding: 0,
              border: "none",
              background: "transparent",
              cursor: "pointer",
            }}
          >
            <img
              src={currentItem.src}
              alt={currentItem.title}
              className="project-gallery-image"
            />
          </button>
        )}

        {/* Video Preview */}
        {currentItem.type === "video" && (
          <button
            type="button"
            onClick={() => setIsExpanded(true)}
            aria-label={`Play ${currentItem.title}`}
            style={{
              position: "relative",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              width: "100%",
              maxWidth: "900px",
              padding: 0,
              border: "none",
              background: "transparent",
              cursor: "pointer",
            }}
          >
            <video
              src={currentItem.src}
              poster={currentItem.poster}
              muted
              playsInline
              preload="metadata"
              style={{
                display: "block",
                width: "100%",
                maxHeight: "650px",
                objectFit: "contain",
                borderRadius: "10px",
                background: "#000",
              }}
            />

            {/* Play Button */}
            <span
              style={{
                position: "absolute",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "70px",
                height: "70px",
                borderRadius: "50%",
                background: "rgba(0, 0, 0, 0.7)",
                color: "white",
                fontSize: "2rem",
                paddingLeft: "5px",
              }}
            >
              ▶
            </span>

          </button>
        )}

        {/* PDF Preview */}
        {currentItem.type === "pdf" && (
          <div
            role="button"
            tabIndex={0}
            aria-label={`View ${currentItem.title}`}
            onClick={() => setIsExpanded(true)}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                setIsExpanded(true);
              }
            }}
            style={{
              position: "relative",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              width: "100%",
              maxWidth: "900px",
              aspectRatio: "16 / 9",
              overflow: "hidden",
              borderRadius: "10px",
              background: "#e9edf2",
              cursor: "pointer",
            }}
          >

            {currentItem.thumbnail ? (
              /* Optional Custom Thumbnail */
              <img
                src={currentItem.thumbnail}
                alt={currentItem.title}
                style={{
                  display: "block",
                  width: "100%",
                  height: "100%",
                  objectFit: "contain",
                }}
              />
            ) : (
              /* Actual First PDF Page */
              <PDFThumbnail
                key={currentItem.src}
                src={currentItem.src}
                title={currentItem.title}
              />
            )}

          </div>
        )}

        <button
          type="button"
          className="project-gallery-button project-gallery-button-right"
          onClick={nextImage}
          aria-label="Next gallery item"
        >
          →
        </button>

      </div>

      {/* Media Information */}
      <div className="project-gallery-info">

        <h3>{currentItem.title}</h3>

        {currentItem.description && (
          <p>{currentItem.description}</p>
        )}

      </div>

      {/* Counter */}
      <div className="project-gallery-counter">
        {currentIndex + 1} / {images.length}
      </div>

      {/* Expanded Media Overlay */}
      {isExpanded && (
        <div
          className="project-gallery-overlay"
          onClick={closeExpandedMedia}
          role="dialog"
          aria-modal="true"
          aria-label={currentItem.title}
        >

          {/* Close Button */}
          <button
            type="button"
            className="project-gallery-close"
            onClick={(event) => {
              event.stopPropagation();
              closeExpandedMedia();
            }}
            aria-label="Close expanded media"
          >
            ×
          </button>

          {/* Expanded Image */}
          {(!currentItem.type || currentItem.type === "image") && (
            <img
              src={currentItem.src}
              alt={currentItem.title}
              className="project-gallery-expanded"
              onClick={(event) => event.stopPropagation()}
            />
          )}

          {/* Expanded Video */}
          {currentItem.type === "video" && (
            <video
              controls
              autoPlay
              playsInline
              className="project-gallery-expanded"
              style={{
                width: "auto",
                height: "auto",
                maxWidth: "90vw",
                maxHeight: "90vh",
                objectFit: "contain",
                background: "#000",
              }}
              onClick={(event) => event.stopPropagation()}
            >
              <source
                src={currentItem.src}
                type={currentItem.mimeType || "video/mp4"}
              />

              Your browser does not support video playback.
            </video>
          )}

          {/* Expanded PDF */}
          {currentItem.type === "pdf" && (
            <div
              onClick={(event) => event.stopPropagation()}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                width: "92vw",
                maxWidth: "1200px",
                height: "90vh",
                gap: "10px",
              }}
            >
              <iframe
                src={`${currentItem.src}#view=FitH`}
                title={currentItem.title}
                style={{
                  width: "100%",
                  height: "100%",
                  border: "none",
                  borderRadius: "8px",
                  background: "#fff",
                }}
              />

              <a
                href={currentItem.src}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  color: "#fff",
                  textDecoration: "underline",
                }}
              >
                Open PDF in New Tab ↗
              </a>

            </div>
          )}

        </div>
      )}

    </div>
  );
};

export default ProjectGallery;