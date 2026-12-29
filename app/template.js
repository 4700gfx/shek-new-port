// Re-mounts on every navigation: four panels lift away, then the page eases in.
export default function Template({ children }) {
  return (
    <>
      <div className="page-wipe" aria-hidden="true"><i /><i /><i /><i /></div>
      <div className="page-in">{children}</div>
    </>
  );
}
