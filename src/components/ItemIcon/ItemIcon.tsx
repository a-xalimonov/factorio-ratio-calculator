import type { IconSize, ItemIconProps } from "./configs";
import './ItemIcon.css';

export function ItemIcon(props: ItemIconProps) {
  const classNameMap: Record<IconSize, string> = {
    small: 'icon-small',
    medium: 'icon-medium',
    large: 'icon-large'
  }
  return (
    <div
      style={{ backgroundImage: `url("./item-icons/${props.path}")` }}
      className={classNameMap[props.size ?? 'medium']}
    />
  )
}