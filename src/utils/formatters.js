/**
 * Parses user entered Property & Type into intelligent title and subtitle components
 * Example: "4 BHK Luxury Villa, Ansal Golf City"
 *  -> title: "4 BHK LUXURY VILLA"
 *  -> subtitle: "ANSAL GOLF CITY"
 */
export function parsePropertyTitle(rawText) {
  if (!rawText || !rawText.trim()) {
    return { title: "LUXURY PROPERTY", subtitle: "" };
  }

  const text = rawText.trim();

  // If comma separated, usually "Title, Project/Society"
  if (text.includes(',')) {
    const parts = text.split(',');
    const title = parts[0].trim().toUpperCase();
    const subtitle = parts.slice(1).join(',').trim().toUpperCase();
    return { title, subtitle };
  }

  // If hyphen or dash separated
  if (text.includes(' - ') || text.includes(' | ')) {
    const delimiter = text.includes(' - ') ? ' - ' : ' | ';
    const parts = text.split(delimiter);
    const title = parts[0].trim().toUpperCase();
    const subtitle = parts.slice(1).join(' · ').trim().toUpperCase();
    return { title, subtitle };
  }

  return { title: text.toUpperCase(), subtitle: "" };
}

/**
 * Parses highlights string using multiple possible delimiters:
 * dots (·, •), commas (,), pipes (|), or newlines
 */
export function parseHighlights(rawHighlights) {
  if (!rawHighlights || !rawHighlights.trim()) {
    return [];
  }

  // Replace various delimiters with a unified separator
  const sanitized = rawHighlights
    .replace(/[•|·|\n]/g, ',')
    .replace(/;/g, ',');

  const items = sanitized
    .split(',')
    .map(item => item.trim())
    .filter(item => item.length > 0);

  return items.slice(0, 5); // display up to 5 cleanly
}

/**
 * Formats Rupee string ensuring ₹ symbol is always intact
 */
export function formatRupeePrice(rawPrice) {
  if (!rawPrice || !rawPrice.trim()) return "Price on Request";
  const trimmed = rawPrice.trim();
  if (trimmed.startsWith("₹") || trimmed.toLowerCase().startsWith("rs") || trimmed.toLowerCase().startsWith("inr")) {
    return trimmed.replace(/^(rs\.?|inr)\s*/i, "₹");
  }
  return `₹${trimmed}`;
}
