/** Only allow same-site paths, never protocol-relative or backslash tricks. */
export function safeNext(value?: string | null) {
  if (!value || !value.startsWith("/") || value.startsWith("//")) {
    return "/account";
  }
  if (value.includes("\\") || /[\u0000-\u001f\u007f]/.test(value)) {
    return "/account";
  }
  return value;
}
