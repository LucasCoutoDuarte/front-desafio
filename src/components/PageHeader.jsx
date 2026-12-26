export default function PageHeader({ title, children, action }) {
  return (
    <header className="page-header">
      <title>{`${title} | ApoioBem`}</title>
      <div>
        <h1>{title}</h1>
        {children && <p>{children}</p>}
      </div>
      {action}
    </header>
  );
}
