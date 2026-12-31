export default function Body(){
const ingredients = ["Chicken", "Oregano", "Tomatoes"]
const ingredientsListItems=ingredients.map(ingredient =>
    <li key={ingredient}>{ingredient}</li>
)
function handleSubmit(event){
    event.preventDefault()
    const formData=new FormData(event.currentTarget)
    const newIngredient=formData.get("ingredient")
    ingredients.push(newIngredient)
    console.log(ingredients)
}
    return(
        <main>
            <form onSubmit={handleSubmit} className="body-content">
             <input className="input-type"
                type="text"
                placeholder="e.g. oregano"
                aria-label="Add ingredient"
                name="ingredient"
                />
                <button className="button-type">+ Add ingredient</button>
            </form>
            <ul>
                {ingredientsListItems}
            </ul>
        </main>
    )

}