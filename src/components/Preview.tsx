import { useRef, useEffect } from "react";
import { Download, X } from "lucide-react";
import type { RecordItem } from "../data";
export const Preview = ({
  item,
  close,
}: {
  item: RecordItem;
  close: () => void;
}) => {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current!;
    d.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      d.close();
      document.body.style.overflow = "";
    };
  }, []);
  return (
    <dialog
      ref={ref}
      aria-label={item.title}
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
    >
      <div className="p-4">
        <div className="flex items-center gap-2 mb-4">
          <strong className="flex-1">{item.title}</strong>
          <a
            className="round"
            aria-label="Download certificate"
            href={item.file}
            download={
              item.title + (item.file === item.image ? ".webp" : ".pdf")
            }
          >
            <Download />
          </a>
          <button className="round" onClick={close} aria-label="Close">
            <X />
          </button>
        </div>
        <img
          className="w-full max-h-[68dvh] object-contain"
          src={item.image}
          alt={item.award}
        />
        <p>{item.description}</p>
      </div>
    </dialog>
  );
};
