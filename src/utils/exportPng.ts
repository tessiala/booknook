import { toPng } from "html-to-image";

export async function exportShelfPng(node: HTMLElement, filename = "bookshelf-studio.png"): Promise<void> {
  const dataUrl = await toPng(node, { pixelRatio: 2 });
  const a = document.createElement("a");
  a.download = filename;
  a.href = dataUrl;
  a.click();
}
