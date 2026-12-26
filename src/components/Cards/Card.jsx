export default function Card({ children, title, description, background }) {
    return (
      <div className="card" style={{ background }}>
        {title && <h3>{title}</h3>}
        {description && <p>{description}</p>}
        {children}
      </div>
    );
  }