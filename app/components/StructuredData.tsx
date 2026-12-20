type Schema = { "@type": string; [property: string]: unknown };

export function StructuredData({ schemas }: { schemas: readonly Schema[] }) {
  return schemas.map((schema) => {
    // Keep translated text (including literal </script>) inside the JSON payload.
    const json = JSON.stringify({ "@context": "https://schema.org", ...schema })
      .replace(/</g, "\\u003c");
    return (
      <script
        key={schema["@type"]}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: json }}
      />
    );
  });
}
