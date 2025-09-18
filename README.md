# Neo4j + Qdrant + Mem0 Integration 🚀

This project demonstrates a **hybrid memory architecture** that combines:

- **Neo4j (Graph Database)** → for nodes, edges, and relationship modeling.
- **Qdrant (Vector Database)** → for semantic search over vector embeddings.
- **Mem0** → as the memory orchestrator to unify graph + vector lookups.

The setup allows queries to be answered based on both **structured graph relationships** and **semantic similarity embeddings**.

---

## 📌 Features

- Store entities as **nodes & edges** in Neo4j.
- Store vector embeddings of nodes inside Qdrant.
- Run **semantic + relational queries** through Mem0.
- Fully containerized with **Docker Compose**.
- Visualization of graph structure and relations.

---

## ⚙️ Tech Stack

- **Neo4j** (Graph Database)
- **Qdrant** (Vector Database)
- **Mem0** (Memory Layer)
- **Docker Compose** (Service orchestration)
- **Node.js** (Integration layer)

---

## 🖼️ Visuals

### Nodes

![Nodes](./public/Nodes.png)

### Relations

![Relations](./public/Relations.png)

### Sample Nodes

![Sample Nodes](./public/Sample-Nodes.png)

### Sample Edges

![Sample Edges](./public/Sample-Edges.png)

### Graph Visualisation

![Visualisation](./public/visualisation.png)

---

## ✨ Future Improvements

- Add authentication & role-based access.
- Build REST APIs on top of graph + vector memory.
- Extend to cloud providers (Neo4j Aura, Qdrant Cloud).

---

## 👨‍💻 Author

**Yash Pandey**
MERN Developer | Data Scientist | Exploring Generative AI

---
