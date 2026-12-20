// The registry: one list that the whole site reads from.
// Cards on the landing page, and later the sidebar and cipher pages, are built from this list.
//
// LATER: each item will also get encrypt(), decrypt(), keyFields and steps,
// coming from the code written by each team member.

const ciphers = [
  {
    id: "pigpen",
    accent: "#12A594",
    name: "Pigpen",
    tagline: "Secret symbols.",
    type: "Substitution",
    image: "pigpen_cypher.png",
    blob: 0,
  },
  {
    id: "route",
    accent: "#3B82C4",
    name: "Route",
    tagline: "Follow the route.",
    type: "Transposition",
    image: "route_cypher.png",
    blob: 1,
  },
  {
    id: "keyword",
    accent: "#5CD6A9",
    name: "Keyword",
    tagline: "Use a keyword.",
    type: "Substitution",
    image: "keyword_cypher.png",
    blob: 2,
  },
  {
    id: "scytale",
    accent: "#35C4E0",
    name: "Scytale",
    tagline: "Wrap and read.",
    type: "Transposition",
    image: "scytale_cypher.png",
    blob: 3,
  },
  {
    id: "grille",
    accent: "#5B7FA6",
    name: "Grille",
    tagline: "Hide and reveal.",
    type: "Transposition",
    image: "grille_cypher.png",
    blob: 4,
  },
];

export default ciphers;
