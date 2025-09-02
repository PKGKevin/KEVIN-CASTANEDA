export default function Card({title = "TITULO"}){
    return (
        <article className="card">
            <div className="card__body">
                <span>COMPONENTE TRES</span>
            </div>
            <footer className="card__footer">
                {title}
            </footer>
        </article>
    )
}