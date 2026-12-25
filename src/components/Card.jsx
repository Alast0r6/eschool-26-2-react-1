function Card({ title, description, bgColor, children }) {
    return (
        <article className="card" style={bgColor ? {backgroundColor: bgColor} : undefined}>
            <h3 className="card-title">{title}</h3>
            {description && <p className="card-description">{description}</p>}
            {children && <div className="card-extra">{children}</div>}
        </article>
    )
}

export default Card