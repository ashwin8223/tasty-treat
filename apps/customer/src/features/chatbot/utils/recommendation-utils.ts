import type { MenuItem } from "@/features/menu/types/menu";
import { matchesPatterns } from "./message-utils";

// Detects requests that should use live menu data rather than a static response.
export function isRecommendationQuery(message: string) {
  const query = message.toLowerCase();

  return matchesPatterns(query, [
    /\b(recommend|recommendation|suggest|suggestion|show me|find me|looking for|i want|i feel like|craving)\b/,
    /\b(what can i order|what should i order|what can i eat|what do you recommend)\b/,
    /\b(vegetarian|non vegetarian|non veg|nonveg|pure veg)\b/,
    /\b(under|below|within|max|maximum|budget|less than)\s*₹?\s*\d+/,
    /\b(starters?|appetizers?|snacks?|desserts?|drinks?|beverages?|pizza|burgers?|pasta|chicken|seafood|fish|rice|noodles|sandwiches?|wraps?|salads?|soups?|breakfast)\b/,
  ]);
}

// Extracts a numeric budget from common phrases such as "under 500" or "below ₹500".
function getBudget(message: string): number | null {
  const query = message.toLowerCase();

  const match = query.match(
    /(?:under|below|within|max(?:imum)?|budget(?:\s+of)?|less than)\s*₹?\s*(\d+)/,
  );

  if (!match) return null;

  const budget = Number(match[1]);

  return Number.isFinite(budget) && budget > 0 ? budget : null;
}

// Maps common food terms to searchable menu keywords.
const categoryTerms: Record<string, string[]> = {
  starters: ["starter", "appetizer"],
  starter: ["starter", "appetizer"],
  appetizers: ["starter", "appetizer"],
  appetizer: ["starter", "appetizer"],
  snacks: ["snack"],
  snack: ["snack"],
  desserts: ["dessert"],
  dessert: ["dessert"],
  drinks: ["drink", "beverage"],
  drink: ["drink", "beverage"],
  beverages: ["drink", "beverage"],
  beverage: ["drink", "beverage"],
  pizza: ["pizza"],
  burger: ["burger"],
  burgers: ["burger"],
  pasta: ["pasta"],
  chicken: ["chicken"],
  seafood: ["seafood"],
  fish: ["fish"],
  rice: ["rice"],
  noodles: ["noodle"],
  noodle: ["noodle"],
  sandwiches: ["sandwich"],
  sandwich: ["sandwich"],
  wraps: ["wrap"],
  wrap: ["wrap"],
  salads: ["salad"],
  salad: ["salad"],
  soups: ["soup"],
  soup: ["soup"],
  breakfast: ["breakfast"],
};

// Filters available menu items by dietary preference, budget, and requested food category.
export function getRecommendations(
  menuItems: MenuItem[],
  message: string,
): MenuItem[] {
  const query = message.toLowerCase();

  let results = menuItems.filter((item) => item.isAvailable);

  const wantsNonVeg = /\b(non veg|nonveg|non vegetarian)\b/.test(query);
  const wantsVeg = !wantsNonVeg && /\b(veg|vegetarian|pure veg)\b/.test(query);

  if (wantsNonVeg) {
    results = results.filter(
      (item) => item.dietaryType.toLowerCase() === "non-veg",
    );
  } else if (wantsVeg) {
    results = results.filter(
      (item) => item.dietaryType.toLowerCase() === "veg",
    );
  }

  const budget = getBudget(message);

  if (budget !== null) {
    results = results.filter((item) => item.price <= budget);
  }

  const requestedTerms = Object.entries(categoryTerms)
    .filter(([term]) => new RegExp(`\\b${term}\\b`).test(query))
    .flatMap(([, keywords]) => keywords);

  const uniqueRequestedTerms = [...new Set(requestedTerms)];

  if (uniqueRequestedTerms.length > 0) {
    results = results.filter((item) => {
      const categoryName = item.categories?.name?.toLowerCase() ?? "";
      const cuisineName = item.categories?.cuisines?.name?.toLowerCase() ?? "";
      const itemName = item.name.toLowerCase();

      const searchableText = `${itemName} ${categoryName} ${cuisineName}`;

      return uniqueRequestedTerms.some((term) => searchableText.includes(term));
    });
  }

  return results
    .sort((a, b) => Number(b.isFeatured) - Number(a.isFeatured))
    .slice(0, 4);
}
