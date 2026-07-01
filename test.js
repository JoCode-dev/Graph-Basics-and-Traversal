const Graph = require("./graph");

console.log("=== Graphe non orienté ===\n");

const undirectedGraph = new Graph(false);

undirectedGraph.addEdge("A", "B");
undirectedGraph.addEdge("A", "C");
undirectedGraph.addEdge("B", "D");
undirectedGraph.addEdge("C", "D");
undirectedGraph.addEdge("D", "E");

console.log("Liste d'adjacence :");
undirectedGraph.printGraph();

console.log("\nVérification des arêtes :");
console.log(`A -> B : ${undirectedGraph.hasEdge("A", "B")}`);
console.log(`B -> A : ${undirectedGraph.hasEdge("B", "A")}`);
console.log(`A -> E : ${undirectedGraph.hasEdge("A", "E")}`);

console.log("\nSuppression de l'arête A-C :");
undirectedGraph.removeEdge("A", "C");
undirectedGraph.printGraph();

console.log("\nDFS depuis A :");
undirectedGraph.dfs("A");
console.log("BFS depuis A :");
undirectedGraph.bfs("A");

console.log("\n=== Graphe orienté ===\n");

const directedGraph = new Graph(true);

directedGraph.addEdge("A", "B");
directedGraph.addEdge("A", "C");
directedGraph.addEdge("B", "D");
directedGraph.addEdge("C", "D");
directedGraph.addEdge("D", "E");

console.log("Liste d'adjacence :");
directedGraph.printGraph();

console.log("\nDFS depuis A :");
directedGraph.dfs("A");
console.log("BFS depuis A :");
directedGraph.bfs("A");

console.log("\n=== Vérification des résultats attendus ===\n");

const expectedUndirectedDFS = ["A", "B", "D", "C", "E"];
const expectedUndirectedBFS = ["A", "B", "D", "C", "E"];
const expectedDirectedDFS = ["A", "B", "D", "E", "C"];
const expectedDirectedBFS = ["A", "B", "C", "D", "E"];

const undirectedDFS = undirectedGraph.dfs("A");
const undirectedBFS = undirectedGraph.bfs("A");
const directedDFS = directedGraph.dfs("A");
const directedBFS = directedGraph.bfs("A");

const arraysEqual = (a, b) =>
  a.length === b.length && a.every((value, index) => value === b[index]);

console.log(
  `DFS non orienté : ${arraysEqual(undirectedDFS, expectedUndirectedDFS) ? "OK" : "ERREUR"}`
);
console.log(
  `BFS non orienté : ${arraysEqual(undirectedBFS, expectedUndirectedBFS) ? "OK" : "ERREUR"}`
);
console.log(
  `DFS orienté : ${arraysEqual(directedDFS, expectedDirectedDFS) ? "OK" : "ERREUR"}`
);
console.log(
  `BFS orienté : ${arraysEqual(directedBFS, expectedDirectedBFS) ? "OK" : "ERREUR"}`
);
