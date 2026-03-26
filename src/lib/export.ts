import { toPng, toJpeg } from "html-to-image";

export type ExportFormat = "png" | "jpg";

export interface ExportOptions {
  format?: ExportFormat;
  scale?: number;
  filename?: string;
}

export async function exportPoster(
  element: HTMLDivElement,
  options: ExportOptions = {},
): Promise<void> {
  const { format = "png", scale = 2, filename = "poster" } = options;

  const config = {
    pixelRatio: scale,
    skipAutoScale: false,
    cacheBust: true,
    style: {
      borderRadius: "0",
    },
  };

  let dataUrl: string;

  if (format === "jpg") {
    dataUrl = await toJpeg(element, { ...config, quality: 0.95 });
  } else {
    dataUrl = await toPng(element, config);
  }

  // Create download link
  const link = document.createElement("a");
  link.href = dataUrl;
  link.download = `${filename}.${format}`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
