import { promotions, type Promotion } from "@/data/promotions";
import { nowWallClock } from "@/lib/datetime";

export function wallDateKey(now = nowWallClock()): string {
  const year = now.getUTCFullYear();
  const month = String(now.getUTCMonth() + 1).padStart(2, "0");
  const day = String(now.getUTCDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function activePromotions(
  today = wallDateKey(),
  items: Promotion[] = promotions,
): Promotion[] {
  return items.filter((promo) => promo.validUntil >= today);
}
