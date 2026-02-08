import { Handle, Position, type NodeProps } from "@xyflow/react";
import type { RecipeNodeType } from "../../shared";
import './RecipeNode.css';
import { memo, type JSX } from "react";
import { ItemIcon } from "../ItemIcon";

export const RecipeNode = memo((props: NodeProps<RecipeNodeType>) => {
  const { item, recipes, recipeI, crafters, crafterI } = props.data;
  const recipe = recipes[recipeI];
  const crafter = crafters[crafterI];
  let title = item.name;
  let cardContent: JSX.Element = <></>;

  if (recipe) {
    const recipesList = recipes.map(({ input, output }, i) => {
      const onSelect = () => props.data.onRecipeSelect(i);
      const isActive = i === recipeI;
      const inputIds = Object.keys(input);
      const outputIds = Object.keys(output);
      return <Recipe key={i} input={inputIds} output={outputIds} isActive={isActive} onSelect={onSelect} />;
    })
    const ingredientsList = Object.entries(recipe.input).map(([id, amount]) => {
      const icon = `${id}.png`;
      const input = crafter.speed * amount / recipe.time;
      const isExpanded = props.data.childItems.includes(id);
      const onExpand = () => props.data.onInputExpand(id);
      return <Ingredient key={id} icon={icon} input={input} isExpanded={isExpanded} onExpand={onExpand} />;
    });
    const craftersList = crafters.map(({ id, speed }, i) => {
      const icon = `${id}.png`;
      const isActive = i === crafterI;
      const onSelect = () => props.data.onCrafterSelect(i);
      return <Crafter key={id} icon={icon} speed={speed} isActive={isActive} onSelect={onSelect} />;
    });

    const output = crafter.speed * recipe.output[item.id] / recipe.time;
    title = `${item.name} (${Number(output.toPrecision(4))}/sec)`;
    cardContent = (
      <div className="card-content nodrag factorio-container-2 inset">
        {recipesList.length > 1 && <section className="recipes-section">{recipesList}</section>}
        <section className="crafters-section">{craftersList}</section>
        <section className="ingredients-section">{ingredientsList}</section>
        <Handle type="target" position={Position.Bottom} />
      </div>
    );
  }

  return (
    <div className="recipe-node factorio-container-3">
      <Handle type="source" position={Position.Top} />
      <div className="card-header">
        <ItemIcon path={item.icon} />
        <div>{title}</div>
        <Button icon="shapes/shape-diagonal-cross" onClick={props.data.onCardClose} />
      </div>
      {cardContent}
    </div>
  )
}, (oldNode, newNode) => oldNode.data === newNode.data);

function Recipe(props: { input: string[], output: string[], isActive: boolean, onSelect: () => void }) {
  const inputList = props.input.map((id) => <ItemIcon key={id} path={`${id}.png`} />);
  const outputList = props.output.map((id) => <ItemIcon key={id} path={`${id}.png`} />);
  const className = 'clickable ' + (props.isActive ? 'factorio-container-4' : 'factorio-container-2');
  return (
    <div
      onClick={props.onSelect}
      className={className}
    >
      {inputList}
      <ItemIcon path="arrows/right-arrow.png" />
      {outputList}
    </div>
  )
}

function Crafter(props: { icon: string, speed: number, isActive: boolean, onSelect: () => void }) {
  const className = 'crafter clickable ' + (props.isActive ? 'factorio-container-4' : 'factorio-container-2');
  return (
    <div
      className={className}
      onClick={props.onSelect}
    >
      <ItemIcon path={props.icon} />
      {`${props.speed * 100}%`}
    </div>
  );
}

function Ingredient(props: { icon: string, input: number, isExpanded: boolean, onExpand: () => void }) {
  const buttonIcon = props.isExpanded ? 'signal/signal-trash-bin' : 'shapes/shape-cross';  
  return (
    <div className="ingredient factorio-container-4">
      <ItemIcon path={props.icon} />
      {`${Number(props.input.toPrecision(4))}/sec`}
      <Button icon={buttonIcon} onClick={props.onExpand} />
    </div>)
}

function Button(props: { icon: string, onClick: () => void }) {
  return (
    <div style={{ lineHeight: '0px', padding: '8px' }} className="clickable factorio-container-3" onClick={props.onClick}>
      <ItemIcon path={`${props.icon}.png`} size="small" />
    </div>
  );
}