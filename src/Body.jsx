export default function Body(){
    return(
        <main>
            <form className="body-content">
             <input className="input-type"
                type="text"
                placeholder="e.g. oregano"
                aria-label="Add ingredient"
                />
                <button className="button-type">+ Add ingredient</button>
            </form>
        </main>
    )

}