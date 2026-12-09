"use client";

export default function XShareButton({
  text = "Check this out!",
}: {
  text?: string;
}) {
  const handleShare = () => {
    const url = window.location.href;
    const tweetText = `${text} ${url}`;

    window.open(
      `https://twitter.com/intent/tweet?text=${encodeURIComponent(tweetText)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <button
      type="button"
      onClick={handleShare}
      className="icn cursor-pointer"
      aria-label="Share on X"
    >
      <i className="bi bi-twitter-x"></i>
    </button>
  );
}