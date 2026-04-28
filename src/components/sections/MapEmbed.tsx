interface MapEmbedProps {
  embedUrl?: string;
  height?: number;
}

export default function MapEmbed({ embedUrl, height = 350 }: MapEmbedProps) {
  if (!embedUrl) {
    return (
      <div
        className="w-full bg-gray-100 border border-gray-200 rounded-2xl flex items-center justify-center text-gray-400 text-sm"
        style={{ height }}
      >
        Map embed will appear here once configured
      </div>
    );
  }
  return (
    <div className="rounded-2xl overflow-hidden border border-gray-200 shadow-sm" style={{ height }}>
      <iframe
        src={embedUrl}
        width="100%"
        height={height}
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title="Service area map"
      />
    </div>
  );
}
