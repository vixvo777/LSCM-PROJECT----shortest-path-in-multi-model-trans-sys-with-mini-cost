import matplotlib
matplotlib.use('Agg')  # Use non-interactive backend for server (prevents GUI errors)
import matplotlib.pyplot as plt
import networkx as nx
import io
import base64
from flask import Flask, render_template, request, jsonify

app = Flask(__name__)

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/calculate', methods=['POST'])
def calculate():
    try:
        data = request.json
        nodes = data.get('nodes', [])
        edges = data.get('edges', [])
        source = data.get('source')
        target = data.get('target')

        # 1. Build Graph
        G = nx.DiGraph()
        
        # Add Nodes
        for node in nodes:
            G.add_node(node['id'], type=node['type'])
            
        # Add Edges
        for edge in edges:
            cost = float(edge['cost'])
            capacity = int(edge['capacity'])
            G.add_edge(edge['u'], edge['v'], cost=cost, capacity=capacity)

        response = {}

        # 2. Shortest Path Calculation
        if source and target and source in G and target in G:
            try:
                path = nx.shortest_path(G, source=source, target=target, weight='cost')
                total_cost = nx.shortest_path_length(G, source=source, target=target, weight='cost')
                response['path'] = path
                response['total_cost'] = total_cost
                response['message'] = "Optimal route found."
            except nx.NetworkXNoPath:
                response['path'] = []
                response['total_cost'] = 0
                response['message'] = "No path exists between these locations."
        else:
            response['message'] = "Invalid Source or Target."
            response['path'] = []

        # 3. Critical Nodes (Betweenness Centrality)
        if len(G) > 0:
            node_btw = nx.betweenness_centrality(G, weight='cost')
            # Get top 3 critical nodes
            sorted_nodes = sorted(node_btw.items(), key=lambda x: -x[1])[:3]
            response['critical_nodes'] = [{"id": k, "score": v} for k, v in sorted_nodes]
        else:
            response['critical_nodes'] = []

        # 4. Generate Image
        plt.figure(figsize=(10, 6))
        pos = nx.spring_layout(G, seed=42)  # Consistent layout

        # Node Colors based on type
        color_map = {'port': '#87CEEB', 'rail': '#90EE90', 'road': '#FFA500', 'hub': '#FFC0CB'}
        node_colors = [color_map.get(G.nodes[n].get('type'), '#ccc') for n in G.nodes()]
        
        # Node Sizes based on importance (centrality)
        node_sizes = [3000 * (0.2 + nx.betweenness_centrality(G, weight='cost').get(n, 0)) for n in G.nodes()]

        # Draw Graph
        nx.draw_networkx_nodes(G, pos, node_color=node_colors, node_size=node_sizes)
        nx.draw_networkx_labels(G, pos)
        
        if G.edges():
            # Thicker lines for higher capacity
            widths = [0.02 * G[u][v]['capacity'] for u, v in G.edges()]
            nx.draw_networkx_edges(G, pos, width=widths, arrowsize=15, edge_color='gray')

        # Highlight Shortest Path in Red
        if response.get('path') and len(response['path']) > 1:
            path_edges = list(zip(response['path'], response['path'][1:]))
            nx.draw_networkx_edges(G, pos, edgelist=path_edges, edge_color='red', width=4, arrowsize=20)

        plt.title("Network Visualization (Red = Optimal Path)")
        plt.axis('off')

        # Save to Base64 string
        img = io.BytesIO()
        plt.savefig(img, format='png', bbox_inches='tight')
        img.seek(0)
        plot_url = base64.b64encode(img.getvalue()).decode()
        plt.close()
        
        response['image'] = plot_url

        return jsonify(response)

    except Exception as e:
        print(e)
        return jsonify({"error": str(e)}), 500

if __name__ == '__main__':
    app.run(debug=True, port=5000)