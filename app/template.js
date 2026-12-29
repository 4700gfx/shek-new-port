// Re-mounts on every navigation: a short panel wipe, then the page eases in.
export default function Template({ children }) {
  return (
    <>
      <div className="page-wipe" aria-hidden="true" />
      <div className="page-in">{children}</div>
    </>
  );
}
