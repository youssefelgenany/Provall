import { WarehouseProductBatch } from '../models/inventory.models';
import { ProductUnitType } from '../constants/inventory-form.constants';

export interface ParsedProductUnit {
  value: number | null;
  type: ProductUnitType | '';
}

export function parseProductUnit(unit: string | null | undefined): ParsedProductUnit {
  const trimmed = (unit ?? '').trim();

  if (!trimmed) {
    return { value: null, type: '' };
  }

  const match = trimmed.match(/^(\d+(?:\.\d+)?)\s*(gm|kg|ton|liter|ml)$/i);

  if (!match) {
    return { value: null, type: '' };
  }

  return {
    value: Number(match[1]),
    type: match[2].toLowerCase() as ProductUnitType
  };
}

export function formatProductUnit(value: number | null | undefined, type: string): string {
  if (value === null || value === undefined || Number.isNaN(value) || !type.trim()) {
    return '';
  }

  return `${value}${type.trim()}`;
}
