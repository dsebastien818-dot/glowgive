// Données des causes (à remplacer par une API/DB plus tard)
export type Cause = {
  slug: string;
  title: string;
  description: string;
  story: string;
  goal: number;
  raised: number;
  donors: number;
  image: string;
  category: "environment" | "education" | "health" | "animals" | "humanitarian";
};

export const causes: Cause[] = [
  {
    slug: "clean-water-africa",
    title: "Clean Water for Africa",
    description: "Bring clean drinking water to rural communities in East Africa.",
    story: "Millions of people in East Africa lack access to clean water. Every day, women and children walk miles to collect water from contaminated sources. Your donation helps build wells and water purification systems that will serve entire communities for generations.",
    goal: 50000,
    raised: 32500,
    donors: 847,
    // Boy drinking water in village - Pexels
    image: "https://images.pexels.com/photos/20008982/pexels-photo-20008982.jpeg?auto=compress&cs=tinysrgb&w=600",
    category: "environment",
  },
  {
    slug: "education-for-all",
    title: "Education for All",
    description: "Build schools and provide supplies for children in need.",
    story: "Education is the key to breaking the cycle of poverty. We're building schools in underserved areas, training teachers, and providing books and supplies to children who would otherwise have no access to education.",
    goal: 75000,
    raised: 48200,
    donors: 1203,
    // Smiling Children in African Classroom - Pexels
    image: "https://images.pexels.com/photos/28593055/pexels-photo-28593055.jpeg?auto=compress&cs=tinysrgb&w=600",
    category: "education",
  },
  {
    slug: "medical-supplies",
    title: "Medical Supplies Fund",
    description: "Provide essential medical equipment to hospitals in crisis.",
    story: "Hospitals in conflict zones and developing regions desperately need medical supplies. From bandages to surgical equipment, your donation directly saves lives by ensuring doctors have the tools they need.",
    goal: 100000,
    raised: 67800,
    donors: 1856,
    // Doctor examining patient - Pexels
    image: "https://images.pexels.com/photos/5215024/pexels-photo-5215024.jpeg?auto=compress&cs=tinysrgb&w=600",
    category: "health",
  },
  {
    slug: "animal-rescue",
    title: "Animal Rescue Network",
    description: "Save and rehabilitate endangered wildlife worldwide.",
    story: "Every year, thousands of animals face extinction due to habitat loss and poaching. Our rescue network provides sanctuary, rehabilitation, and release programs for endangered species.",
    goal: 30000,
    raised: 21400,
    donors: 623,
    // Elephant in natural habitat - Pexels
    image: "https://images.pexels.com/photos/66898/elephant-cub-tsavo-kenya-66898.jpeg?auto=compress&cs=tinysrgb&w=600",
    category: "animals",
  },
  {
    slug: "hunger-relief",
    title: "Global Hunger Relief",
    description: "Feed families facing food insecurity around the world.",
    story: "Hunger affects millions worldwide. We work with local partners to provide nutritious meals, support sustainable farming, and build food security in vulnerable communities.",
    goal: 80000,
    raised: 54300,
    donors: 1432,
    // People preparing food packs / food donation - Pexels
    image: "https://images.pexels.com/photos/6995247/pexels-photo-6995247.jpeg?auto=compress&cs=tinysrgb&w=600",
    category: "humanitarian",
  },
  {
    slug: "tech-for-youth",
    title: "Tech Skills for Youth",
    description: "Teach coding and digital skills to underprivileged youth.",
    story: "The future is digital, but not everyone has equal access. We provide computers, internet access, and coding education to young people from disadvantaged backgrounds, opening doors to new opportunities.",
    goal: 45000,
    raised: 28900,
    donors: 756,
    // Young people learning on computers - Pexels
    image: "https://images.pexels.com/photos/5905709/pexels-photo-5905709.jpeg?auto=compress&cs=tinysrgb&w=600",
    category: "education",
  },
];

export const categories = ["all", "environment", "education", "health", "animals", "humanitarian"] as const;

export const categoryLabels: Record<string, string> = {
  all: "All Causes",
  environment: "Environment",
  education: "Education",
  health: "Health",
  animals: "Animals",
  humanitarian: "Humanitarian",
};

// Chiffres globaux calculés à partir des causes affichées (une seule source de vérité).
// À remplacer par les vrais chiffres du client dès que les vraies causes sont en ligne.
export const platformStats = {
  causes: causes.length,
  categories: categories.length - 1,
  raised: causes.reduce((sum, c) => sum + c.raised, 0),
  donors: causes.reduce((sum, c) => sum + c.donors, 0),
};
