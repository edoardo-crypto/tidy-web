// This file IS the backend. It runs on the server, never in the browser.
// Because it lives at app/api/tidy/route.js, Next.js exposes it at the URL /api/tidy.
// It listens for POST requests, cleans the text, and sends the result back.

// The same cleanup rules as the tidy CLI, now living on the server.
function tidyText(text) {
  const lines = text.split("\n").map((line) => {
    // Collapse runs of spaces or tabs into one, then trim the ends.
    line = line.replace(/[ \t]+/g, " ").trim();
    // Replace em dashes and en dashes with a comma.
    line = line.replace(/\s*[—–]\s*/g, ", ");
    // A lone lowercase "i" becomes "I".
    line = line.replace(/\bi\b/g, "I");
    // Capitalize the first letter of the line.
    line = line.replace(/^\s*[a-z]/, (m) => m.toUpperCase());
    // Capitalize the first letter after . ! ?
    line = line.replace(/([.!?]\s+)([a-z])/g, (_, p, c) => p + c.toUpperCase());
    return line;
  });
  // Squeeze 3+ blank lines down to a single blank line, then trim.
  return lines.join("\n").replace(/\n{3,}/g, "\n\n").trim();
}

// This function runs whenever someone sends a POST request to /api/tidy.
export async function POST(request) {
  // Read the JSON the caller sent us, and pull out the "text" field.
  const { text } = await request.json();

  // If they sent us nothing usable, reply with an error instead of crashing.
  if (typeof text !== "string") {
    return Response.json({ error: "Send a JSON body like { text: \"...\" }" }, { status: 400 });
  }

  // Do the work, then send the cleaned version back as JSON.
  const cleaned = tidyText(text);
  return Response.json({ cleaned });
}
