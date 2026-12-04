// UI-only picklist for Gender. Unlike the enums in lib/enums.ts it is not
// enforced by the Item schema (a free-text String there). Category, Brand,
// Material and Finish are free text everywhere; their suggestions come from the
// values the store already uses (lib/catalog/facets.ts), so nothing is
// specific to one kind of product.
export const GENDER_OPTIONS = ["Men", "Women", "Kids", "Teens", "Adults"] as const;

// Categories that have their own measurement fields (lib/measurements). Any
// other category is fine too; it simply has no special measurement form.
export const CATEGORY_OPTIONS = ["Bracelet", "Ring", "Pendant", "Earring", "Bangle", "Necklace", "Anklet"] as const;
