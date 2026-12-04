export default function PageHeading({ eyebrow, heading, description, action }) {
  return (
    <header className="page-heading">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h1 tabIndex={-1}>{heading}</h1>
        <p className="lede">{description}</p>
      </div>
      {action}
    </header>
  )
}
