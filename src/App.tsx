import { MainView } from "./views/MainView";
import { getFactorioData } from "./services/RecipeService";

const factorioData = await getFactorioData();

export default function App() {
  return (
    <>
      <MainView factorioData={factorioData}/>
    </>
  );
}