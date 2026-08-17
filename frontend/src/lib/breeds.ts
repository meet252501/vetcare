export const speciesBreeds: Record<string, string[]> = {
  Dog: [
    "Mixed Breed",
    "Golden Retriever",
    "Labrador Retriever",
    "French Bulldog",
    "English Bulldog",
    "German Shepherd",
    "Poodle",
    "Beagle",
    "Rottweiler",
    "Yorkshire Terrier",
    "Dachshund",
    "Boxer",
    "Siberian Husky",
    "Other"
  ],
  Cat: [
    "Mixed Breed (Domestic Shorthair)",
    "Mixed Breed (Domestic Longhair)",
    "Persian",
    "Maine Coon",
    "Ragdoll",
    "Siamese",
    "British Shorthair",
    "Sphynx",
    "Bengal",
    "Scottish Fold",
    "Abyssinian",
    "Other"
  ],
  Bird: [
    "Parakeet (Budgie)",
    "Cockatiel",
    "Parrot",
    "Canary",
    "Finch",
    "Lovebird",
    "Macaw",
    "Cockatoo",
    "Other"
  ],
  Rabbit: [
    "Mixed Breed",
    "Holland Lop",
    "Mini Lop",
    "Netherland Dwarf",
    "Lionhead",
    "Flemish Giant",
    "Rex",
    "Other"
  ],
  Hamster: [
    "Syrian",
    "Dwarf Campbell",
    "Dwarf Winter White",
    "Roborovski",
    "Chinese",
    "Other"
  ],
  Reptile: [
    "Bearded Dragon",
    "Gecko",
    "Snake (Ball Python)",
    "Snake (Corn Snake)",
    "Turtle",
    "Tortoise",
    "Chameleon",
    "Other"
  ],
  Fish: [
    "Betta",
    "Goldfish",
    "Guppy",
    "Tetra",
    "Angelfish",
    "Cichlid",
    "Koi",
    "Other"
  ],
  Other: [
    "Unknown",
    "Mixed",
    "Other"
  ]
};

export const speciesList = Object.keys(speciesBreeds);
