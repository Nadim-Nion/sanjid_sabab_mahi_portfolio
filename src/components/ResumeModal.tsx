import { useEffect, useRef, useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import { motion } from "framer-motion";
import {
  Download,
  X,
  ChevronLeft,
  ChevronRight,
  LoaderCircle,
} from "lucide-react";

import { resume } from "../data";

// PDF.js worker configuration
pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url,
).toString();

type ResumeModalProps = {
  onClose: () => void;
};

export const ResumeModal = ({ onClose }: ResumeModalProps) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const [pageNumber, setPageNumber] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [pageWidth, setPageWidth] = useState(0);

  // Modal lifecycle
  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    const previousOverflow = document.body.style.overflow;

    dialog.showModal();
    document.body.style.overflow = "hidden";

    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  // Responsive PDF width
  useEffect(() => {
    const container = containerRef.current;

    if (!container) return;

    const observer = new ResizeObserver(([entry]) => {
      setPageWidth(Math.min(entry.contentRect.width, 850));
    });

    observer.observe(container);

    return () => observer.disconnect();
  }, []);

  const previousPage = () => {
    setPageNumber((prev) => Math.max(1, prev - 1));
  };

  const nextPage = () => {
    setPageNumber((prev) => Math.min(totalPages, prev + 1));
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="resume-title"
      onCancel={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      className="resume-modal"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.25 }}
        className="flex max-h-[92dvh] flex-col"
      >
        {/* Modal Header */}
        <div
          className="
            flex shrink-0 items-center justify-between
            gap-3 border-b border-(--line)
            px-4 py-3 sm:px-6 sm:py-4
          "
        >
          <div>
            <h3 id="resume-title">Résumé</h3>

            <span className="text-xs opacity-70 sm:text-sm">
              Sanjid Sabab Mahi
            </span>
          </div>

          <div className="flex items-center gap-2">
            {/* Download Button */}
            <a
              href={resume}
              download="Sanjid_Sabab_Mahi_Resume.pdf"
              className="btn compact"
              aria-label="Download résumé"
              title="Download résumé"
            >
              <Download size={17} />
              Download
            </a>

            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              className="round"
              aria-label="Close résumé"
              title="Close"
            >
              <X size={21} />
            </button>
          </div>
        </div>

        {/* PDF Viewer */}
        <div
          className="
            min-h-0 flex-1 overflow-auto
            bg-(--soft) p-2 sm:p-5
          "
        >
          <div
            ref={containerRef}
            className="flex w-full justify-center"
          >
            <Document
              file={resume}
              onLoadSuccess={({ numPages }) => {
                setTotalPages(numPages);
              }}
              loading={
                <div className="flex min-h-72 items-center justify-center gap-3">
                  <LoaderCircle className="animate-spin" size={24} />
                  <span>Loading résumé...</span>
                </div>
              }
              error={
                <div className="py-16 text-center">
                  <p>Unable to load the résumé.</p>

                  <a
                    href={resume}
                    download="Sanjid_Sabab_Mahi_Resume.pdf"
                    className="btn mt-4"
                  >
                    Download PDF
                  </a>
                </div>
              }
            >
              {pageWidth > 0 && (
                <Page
                  pageNumber={pageNumber}
                  width={pageWidth}
                  renderTextLayer={false}
                  renderAnnotationLayer={false}
                  devicePixelRatio={Math.min(
                    window.devicePixelRatio || 1,
                    2,
                  )}
                  className="overflow-hidden rounded-sm shadow-lg"
                />
              )}
            </Document>
          </div>
        </div>

        {/* Pagination */}
        {totalPages > 0 && (
          <div
            className="
              flex shrink-0 items-center justify-center
              gap-5 border-t border-(--line)
              px-4 py-3
            "
          >
            {totalPages > 1 && (
              <button
                type="button"
                onClick={previousPage}
                disabled={pageNumber === 1}
                className="round disabled:cursor-not-allowed disabled:opacity-30"
                aria-label="Previous page"
              >
                <ChevronLeft size={20} />
              </button>
            )}

            <span className="text-sm font-medium">
              Page {pageNumber} of {totalPages}
            </span>

            {totalPages > 1 && (
              <button
                type="button"
                onClick={nextPage}
                disabled={pageNumber === totalPages}
                className="round disabled:cursor-not-allowed disabled:opacity-30"
                aria-label="Next page"
              >
                <ChevronRight size={20} />
              </button>
            )}
          </div>
        )}
      </motion.div>
    </dialog>
  );
};