🚛 Gati Shakti Network Planner

A Multimodal Logistics Optimization System inspired by the PM Gati Shakti National Master Plan.

This web application serves as a digital decision-support tool for logistics planning. It leverages Graph Theory to visualize infrastructure networks (Ports, Rails, Roads, Hubs), calculate optimal transport routes using Dijkstra's algorithm, and identify critical infrastructure bottlenecks using centrality measures.

🚀 Features

Multimodal Graph Creation: Dynamically add nodes (Ports, Rail Stations, Hubs) and edges (Connections) to build a digital twin of the logistics network.

Optimal Route Calculation: Uses Dijkstra’s Algorithm to find the most efficient path between two points based on Cost (Time/Money).

Bottleneck Detection: Uses Betweenness Centrality to scientifically identify high-stress nodes that require infrastructure upgradation.

Dynamic Visualization: Generates real-time visual graphs of the network with the optimal path highlighted.

Real-World Simulation: Includes demo data based on the Mumbai Metropolitan Region (JNPT, Bhiwandi, Panvel, etc.).

🛠️ Tech Stack

Backend: Python, Flask

Computation: NetworkX (Graph Algorithms), NumPy/SciPy

Visualization: Matplotlib (Server-side plotting)

Frontend: HTML5, CSS3 (Cyber/Tech Theme), JavaScript (Fetch API)

📂 Project Structure

gati_shakti/
├── app.py               # Flask Application Entry Point
├── requirements.txt     # Python Dependencies
├── templates/
│   └── index.html       # Frontend UI
└── static/
    ├── styles.css       # Tech-themed Styling
    └── app.js           # Client-side Logic


⚡ Installation & Setup

1. Clone the Repository

git clone [https://github.com/yourusername/gati-shakti-planner.git](https://github.com/yourusername/gati-shakti-planner.git)
cd gati-shakti-planner


2. Set up a Virtual Environment (Recommended)

# Windows
python -m venv venv
venv\Scripts\activate

# Mac/Linux
python3 -m venv venv
source venv/bin/activate


3. Install Dependencies

pip install -r requirements.txt


4. Run the Application

python app.py


5. Access the Dashboard

Open your web browser and navigate to:
http://127.0.0.1:5000

📖 How to Use

Add Nodes: Input infrastructure points (e.g., "JNPT_Port", "Bhiwandi_Hub") and select their type.

Add Connections: Create links between nodes. Input the Cost (Travel time/Expense) and Capacity (Max throughput).

Load Demo Data: Click "Load Demo Data" to instantly populate the graph with a real-world scenario based on the Mumbai Logistics Corridor.

Calculate: Select a Start Node and an End Node, then click "Calculate Shortest Path".

Analyze:

View the Total Cost and the Optimal Path.

Check the Critical Nodes list to see which locations are potential choke points.

View the generated Network Map (Red line indicates the optimal route).

🇮🇳 Alignment with PM Gati Shakti

This project operationalizes the vision of the PM Gati Shakti National Master Plan by:

Breaking Silos: Treating Road, Rail, and Port networks as a single integrated graph.

Data-Driven Planning: Moving from intuition-based planning to algorithmic optimization.

Gap Identification: Using mathematical centrality to prioritize infrastructure spending where it is needed most.

📄 License

This project is open-source and available under the MIT License.
