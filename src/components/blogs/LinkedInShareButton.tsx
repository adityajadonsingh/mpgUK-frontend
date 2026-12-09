"use client";

export default function LinkedInShareButton() {
  const handleShare = () => {
    const url = window.location.href;

    window.open(
      `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <button
      type="button"
      onClick={handleShare}
      className="icn cursor-pointer"
      aria-label="Share on LinkedIn"
    >
      <i className="bi bi-linkedin"></i>
    </button>
  );
}