
export default function BlogContent({ content }: { content: string }) {
  return (
    <div
      className="text-gray-700 prose max-w-none blog-content"
      dangerouslySetInnerHTML={{ __html: content }}
    />
  );
}

