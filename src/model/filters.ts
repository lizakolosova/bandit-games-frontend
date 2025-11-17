// Import the const objects WITHOUT 'type' keyword (for runtime use)
import { TypeOfCuisine } from "./restaurantSchema.ts";
import { DishType, FoodTag } from "./dish.ts";

import type { Restaurant } from "./restaurantSchema.ts";
import type { Dish } from "./dish.ts";

export type RestaurantType = typeof TypeOfCuisine[keyof typeof TypeOfCuisine];
export type DishTag = typeof FoodTag[keyof typeof FoodTag];
export type DishTypeValue = typeof DishType[keyof typeof DishType];

export { TypeOfCuisine, FoodTag, DishType };

export const RESTAURANT_TYPES = Object.values(TypeOfCuisine);
export const DISH_TAGS = Object.values(FoodTag);
export const DISH_TYPES = Object.values(DishType);

export interface FilterState {
    restaurantType: RestaurantType | null;
    dishTag: DishTag | null;
    dishType: DishTypeValue | null;
}

// Re-export for convenience
export type { Restaurant, Dish };