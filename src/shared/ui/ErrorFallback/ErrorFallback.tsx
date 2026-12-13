interface Props {
  error: Error | null;
  onRetry: () => void;
}

export function ErrorFallback({ error, onRetry }: Props) {
  return (
    <div
      style={{
        padding: "40px",
        textAlign: "center",
        backgroundColor: "var(--color-surface)",
        borderRadius: "var(--radius-l)",
        margin: "20px 0",
        boxShadow: "var(--shadow-sm)",
      }}
    >
      <h2 style={{ color: "var(--color-text-main)", marginBottom: "10px" }}>
        Oops! Something went wrong.
      </h2>
      <p style={{ color: "var(--color-text-muted)", marginBottom: "20px" }}>
        {error?.message || "An unexpected error occurred."}
      </p>
      <button
        onClick={onRetry}
        style={{
          backgroundColor: "var(--color-primary)",
          color: "var(--color-text-light)",
          border: "none",
          padding: "10px 20px",
          borderRadius: "var(--radius-s)",
          cursor: "pointer",
          fontWeight: "bold",
        }}
      >
        Try again
      </button>
    </div>
  );
}
