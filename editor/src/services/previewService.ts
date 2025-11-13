export function generatePreviewUrl(pageId: string, tenantSlug: string) {
  return `http://localhost:3001/${tenantSlug}/preview?pageId=${pageId}`;
}

export function openPreview(pageId: string, tenantSlug: string) {
  const url = generatePreviewUrl(pageId, tenantSlug);
  window.open(url, "_blank");
}
