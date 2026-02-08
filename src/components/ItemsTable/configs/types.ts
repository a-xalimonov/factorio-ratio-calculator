import type { FactorioItem } from "../../../shared";

export type ItemsTableProps = {
    itemsMap: Record<string, FactorioItem>,
    onResetGraph: () => void;
    onItemClick: (item: string) => void
};