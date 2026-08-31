import { toPng, toBlob } from 'html-to-image';
import confetti from 'canvas-confetti';

/**
 * Exports the specified HTML element as a crisp 1080x1350 (or high-DPI) PNG image.
 */
export async function exportPostAsPng(elementId, fileName = 'EstatePro-Property-Post.png') {
  const node = document.getElementById(elementId);
  if (!node) {
    throw new Error(`Element with id "${elementId}" not found`);
  }

  // Ensure all fonts are ready before taking screenshot
  try {
    if (document.fonts && document.fonts.ready) {
      await document.fonts.ready;
    }
  } catch {
    // Continue if fonts API not supported
  }

  // Precise bounding client rectangle dimensions
  const rect = node.getBoundingClientRect();
  const width = Math.ceil(rect.width);
  const height = Math.ceil(rect.height);

  // Options for crisp, pixel-perfect render matching high-res social media format
  const options = {
    quality: 1,
    pixelRatio: 2, // Crisp 2x retina rendering without overflow truncation
    width: width,
    height: height,
    cacheBust: false, // Don't bust cache on fonts/images
    style: {
      transform: 'none',
      margin: '0',
      maxWidth: 'none',
      width: `${width}px`,
      height: `${height}px`,
    },
    filter: (domNode) => {
      // Don't include control buttons or overlays if any inside card
      return !domNode.classList?.contains('no-export');
    }
  };

  try {
    const dataUrl = await toPng(node, options);
    
    // Create download trigger
    const link = document.createElement('a');
    link.download = fileName;
    link.href = dataUrl;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    // Fire subtle celebration confetti
    try {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.75 },
        colors: ['#F59E0B', '#9333EA', '#EC4899', '#3B82F6']
      });
    } catch {
      // Non-critical confetti fallback
    }

    return true;
  } catch (err) {
    console.error('Failed to export post as image:', err);
    throw err;
  }
}

/**
 * Copies property details text to clipboard
 */
export async function copyDetailsToClipboard(propertyData, brandConfig) {
  const text = `🏡 *${propertyData.propertyType}*
📍 Location: ${propertyData.location}
💰 Price: ${propertyData.price}
✨ Highlights: ${propertyData.highlights}

📞 Contact: ${brandConfig.phone}
🌐 Website: ${brandConfig.website}
🏢 Presented by ${brandConfig.name}
"${brandConfig.tagline}"`;

  await navigator.clipboard.writeText(text);
  return text;
}

/**
 * Triggers native mobile/desktop Web Share API or falls back to copy
 */
export async function sharePost(propertyData, brandConfig) {
  const shareData = {
    title: propertyData.propertyType || "Luxury Property for Sale",
    text: `Check out this property: ${propertyData.propertyType} at ${propertyData.location} (${propertyData.price}) - Presented by ${brandConfig.name}`,
    url: window.location.href,
  };

  if (navigator.share && navigator.canShare && navigator.canShare(shareData)) {
    await navigator.share(shareData);
    return { shared: true, method: 'native' };
  } else {
    // Fallback: copy details
    await copyDetailsToClipboard(propertyData, brandConfig);
    return { shared: true, method: 'clipboard' };
  }
}
