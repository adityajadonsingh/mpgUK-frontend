"use client";

export default function FacebookShareButton() {
  const handleShare = () => {
    const shareUrl = window.location.href;

    window.open(
      `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <button
      type="button"
      onClick={handleShare}
      className="icn cursor-pointer"
      aria-label="Share on Facebook"
    >
      <i className="bi bi-facebook"></i>
    </button>
  );
}