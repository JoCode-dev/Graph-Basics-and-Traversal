class Graph {
  constructor(directed = false) {
    this.directed = directed;
    this.adjacencyList = new Map();
  }

  addVertex(vertex) {
    if (!this.adjacencyList.has(vertex)) {
      this.adjacencyList.set(vertex, []);
    }
  }

  addEdge(vertex1, vertex2) {
    this.addVertex(vertex1);
    this.addVertex(vertex2);

    this.adjacencyList.get(vertex1).push(vertex2);

    if (!this.directed) {
      this.adjacencyList.get(vertex2).push(vertex1);
    }
  }

  removeEdge(vertex1, vertex2) {
    if (!this.adjacencyList.has(vertex1) || !this.adjacencyList.has(vertex2)) {
      return;
    }

    this.adjacencyList.set(
      vertex1,
      this.adjacencyList.get(vertex1).filter((neighbor) => neighbor !== vertex2)
    );

    if (!this.directed) {
      this.adjacencyList.set(
        vertex2,
        this.adjacencyList.get(vertex2).filter((neighbor) => neighbor !== vertex1)
      );
    }
  }

  hasEdge(vertex1, vertex2) {
    if (!this.adjacencyList.has(vertex1)) {
      return false;
    }

    return this.adjacencyList.get(vertex1).includes(vertex2);
  }

  printGraph() {
    for (const [vertex, neighbors] of this.adjacencyList) {
      console.log(`${vertex} -> [${neighbors.join(", ")}]`);
    }
  }

  dfs(startVertex) {
    const visited = new Set();
    const order = [];

    const dfsVisit = (vertex) => {
      visited.add(vertex);
      order.push(vertex);

      for (const neighbor of this.adjacencyList.get(vertex) || []) {
        if (!visited.has(neighbor)) {
          dfsVisit(neighbor);
        }
      }
    };

    if (this.adjacencyList.has(startVertex)) {
      dfsVisit(startVertex);
    }

    console.log(`DFS: ${order.join(" -> ")}`);
    return order;
  }

  bfs(startVertex) {
    const visited = new Set();
    const order = [];

    if (!this.adjacencyList.has(startVertex)) {
      return order;
    }

    const queue = [startVertex];
    visited.add(startVertex);

    while (queue.length > 0) {
      const vertex = queue.shift();
      order.push(vertex);

      for (const neighbor of this.adjacencyList.get(vertex)) {
        if (!visited.has(neighbor)) {
          visited.add(neighbor);
          queue.push(neighbor);
        }
      }
    }

    console.log(`BFS: ${order.join(" -> ")}`);
    return order;
  }
}

module.exports = Graph;
