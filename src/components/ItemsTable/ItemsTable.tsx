import { memo, useMemo, useState, type JSX } from "react";
import { ItemIcon } from "../ItemIcon";
import { ITEM_GROUPS, type ItemsTableProps } from "./configs";
import './ItemsTable.css';
import type { FactorioItem } from "../../shared";

export const ItemsTable = memo((props: ItemsTableProps) => {
  const getTableCell = (item: FactorioItem) => (
    <div
      key={item.id}
      onClick={() => props.onItemClick(item.id)}
      className=" items-table__cell clickable factorio-container-2"
    >
      <ItemIcon path={item.icon} />
    </div>
  );

  const getTableRow = (cells: JSX.Element[], key?: string) => (
    <div key={key} className="items-table__row" >
      {cells}
    </div>
  );

  const getTableTab = (key: string | number, icon: string, isActive: boolean, onClick: () => void) => (
    <div
      key={key}
      onClick={onClick}
      className={isActive ? 'clickable items-table__active-tab' : 'clickable items-table__tab' }
    >
      <img width={64} height={64} src={`./item-group/${icon}`}></img>
    </div>
  );

  const [selectedTab, changeTab] = useState(0);

  const subgroupItems: Record<string, FactorioItem[]> = {};
  Object.values(props.itemsMap).forEach((item) => {
    if (!subgroupItems[item.subgroup]) subgroupItems[item.subgroup] = [];
    subgroupItems[item.subgroup].push(item);
  });
  Object.keys(subgroupItems).forEach((key) => {
    subgroupItems[key] = subgroupItems[key].sort((a, b) => a.order.localeCompare(b.order));
    
  });

  const groups = useMemo(() => ITEM_GROUPS.map((group) => group.subgroups
    .filter((subgroup) => subgroupItems[subgroup]?.length)
    .map((subgroup) => {
      const tableCells = subgroupItems[subgroup].map(getTableCell)
      return getTableRow(tableCells, subgroup);
    })
  ), [props.onItemClick]);

  const tabs = ITEM_GROUPS.map((group, i) => {
    return getTableTab(i, group.icon, i === selectedTab, () => changeTab(i))
  })


  return (
    <div className="factorio-container-3 items-table__container">
      <div className="items-table__header">
        <div className="clickable factorio-container-3" onClick={props.onResetGraph}>
          <ItemIcon path="signal/signal-trash-bin.png" ></ItemIcon>
        </div>
      </div>
      <div className="factorio-container-2 inset">
        <div className="items-table__tabs">{tabs}</div>
        <div style={{ padding: '12px' }}>
          <div className="factorio-container-1 inset">
            {groups[selectedTab]}
          </div>
        </div>
      </div>
    </div>
  )
});