import { useState ,useRef ,useEffect } from "react"
import {getRecipe} from "../Ai" 
import Recipe from "./Recipe";
export default function Form()

{
  const[ingridients , setIngridients] =  useState([]);
  const ingridientsLi = ingridients.map((ingridient )=><li key={ingridient}>{ingridient}</li>)
  
  function enterIngridient(formData)
  {
    
    
    const newIngridient = formData.get("ingridient")
    setIngridients(function(prevIngridients)
  {
    return[...prevIngridients,newIngridient]
  })
  }
  const [responseRecipe,setRepsonseRecipe] = useState("") ; 
  const recipeSection = useRef(null);
  useEffect(() => { 
    if (responseRecipe !== "" && recipeSection.current !== null) {
        recipeSection.current.scrollIntoView()
    }
}, [responseRecipe])  

  
  async function getResponse()
  {
    const response =await getRecipe(ingridients)
    setRepsonseRecipe(response)
    
  }
  
  return (
  <main>
  <form action={enterIngridient}>
    <input type = "text" name="ingridient" placeholder="eg. chicken" aria-label="Add ingredient"/>
    <button type = "submit" >+ Add ingredient</button>
  </form>
  {ingridients.length != 0 && <h1>Ingredients on Hand :</h1>}
  <div className = "listContainer">
    <ul>{ingridientsLi}</ul>
  </div>
  {ingridients.length >
   5 && <div className = "recipieContainer">
    <div ref = {recipeSection}>
      <h3>Ready for a recipe?</h3>
      <p>Generate a recipe from your list of ingredients.</p>
    </div>
      <button onClick={getResponse}>Get a recipe</button>
  </div>}
    <Recipe response = {responseRecipe}/>
  </main>)
}