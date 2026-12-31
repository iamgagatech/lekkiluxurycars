/**
 * Short review excerpts published by customers on the business's Google profile.
 * Excerpts are attributed to their authors and link back to the full listing.
 */
export interface Review {
  quote: string;
  author: string;
  rating: number;
}

export const REVIEWS: Review[] = [
  {
    quote: "Outstanding deals with car, can't wait to be back again",
    author: "Oluwakorede S.",
    rating: 5,
  },
  {
    quote:
      "Very reliable mechanic in Lekki. They diagnosed the problem properly and didn't overcharge. Highly recommend.",
    author: "Mnejajs",
    rating: 5,
  },
  {
    quote:
      "Lekki car luxury is one of the best car dealer have had a deal with around Lekki, and my experience was nice over there",
    author: "Olusola O.",
    rating: 5,
  },
  {
    quote: "Got a clean car at a fair price. No issues so far, everything is working perfectly",
    author: "Bamigbala D.",
    rating: 5,
  },
  {
    quote: "Best luxury car dealers have ever come across",
    author: "Racheal A.",
    rating: 5,
  },
  {
    quote: "Truly and professionally luxury, with services that make me live the rich life",
    author: "Bin S.",
    rating: 5,
  },
];
