export function PageHeader({ title, description, actions }) {
  return (
    <div className="page-title-row">
      <div>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      {actions ? <div className="toolbar">{actions}</div> : null}
    </div>
  );
}
