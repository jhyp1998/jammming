export default async function generateCodeVerifier() {
  const bytes = crypto.getRandomValues(new Uint8Array(64));

  const chars =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  const verifier = Array.from(bytes, (byte) => chars[byte % chars.length]).join(
    "",
  );
  const encoded = new TextEncoder().encode(verifier);

  const hash = await crypto.subtle.digest("SHA-256", encoded);

  const base64 = btoa(String.fromCharCode(...new Uint8Array(hash)));

  const challenge = base64
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");

  return { verifier, challenge };
}
