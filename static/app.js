let nodes = [];
let edges = [];

// --- UI HELPERS ---
function updateLists() {
    // 1. Update Node Display
    const nList = document.getElementById('node-list');
    nList.innerHTML = nodes.map(n => `<div><b>${n.id}</b> <small>(${n.type})</small></div>`).join('');

    // 2. Update Edge Display
    const eList = document.getElementById('edge-list');
    eList.innerHTML = edges.map(e => `<div>${e.u} → ${e.v} <small>(Cost:${e.cost})</small></div>`).join('');

    // 3. Update All Dropdowns
    const dropdowns = ['edge-source', 'edge-target', 'start-node', 'end-node'];
    dropdowns.forEach(dId => {
        const el = document.getElementById(dId);
        const currentVal = el.value;
        // Reset but keep the first "placeholder" option
        el.innerHTML = el.options[0].outerHTML;
        // Add nodes
        nodes.forEach(n => {
            const opt = document.createElement('option');
            opt.value = n.id;
            opt.text = n.id;
            el.appendChild(opt);
        });
        // Restore selection if it still exists, else default
        if (nodes.find(n => n.id === currentVal)) {
            el.value = currentVal;
        }
    });
}

// --- ACTIONS ---
function addNode() {
    const id = document.getElementById('node-id').value.trim();
    const type = document.getElementById('node-type').value;
    if (!id) return alert("Enter a node name");
    if (nodes.find(n => n.id === id)) return alert("Node already exists");
    
    nodes.push({ id, type });
    document.getElementById('node-id').value = '';
    updateLists();
}

function addEdge() {
    const u = document.getElementById('edge-source').value;
    const v = document.getElementById('edge-target').value;
    const cost = document.getElementById('edge-cost').value;
    const cap = document.getElementById('edge-cap').value;

    if (!u || !v || u === v || u.includes('...')) return alert("Select valid source and target");
    
    edges.push({ u, v, cost, capacity: cap });
    updateLists();
}

async function calculate() {
    const source = document.getElementById('start-node').value;
    const target = document.getElementById('end-node').value;
    
    if (source.includes('Start') || target.includes('End')) return alert("Select Start and End nodes");

    // Show loading
    document.getElementById('loading').classList.remove('hidden');
    document.getElementById('results').classList.add('hidden');

    try {
        const res = await fetch('/calculate', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ nodes, edges, source, target })
        });
        
        const data = await res.json();
        if(data.error) throw new Error(data.error);

        // Display Results
        document.getElementById('res-cost').innerText = data.total_cost;
        document.getElementById('res-path').innerText = data.path.join(" ➝ ");
        
        document.getElementById('res-bottlenecks').innerHTML = data.critical_nodes.map(n => 
            `<li>${n.id} (Score: ${n.score.toFixed(3)})</li>`
        ).join('');

        if(data.image) {
            document.getElementById('graph-img').src = "data:image/png;base64," + data.image;
        }

        document.getElementById('results').classList.remove('hidden');

    } catch (err) {
        alert("Error: " + err.message);
    } finally {
        document.getElementById('loading').classList.add('hidden');
    }
}

function loadDemoData() {
    // Real-world Mumbai Logistics Network Data
    nodes = [
        {id:'JNPT_Port', type:'port'},          // Nhava Sheva Port
        {id:'Mumbai_Port', type:'port'},        // Old Mumbai Port
        {id:'Panvel_Rail', type:'rail'},        // Critical Junction
        {id:'Vasai_Rail', type:'rail'},         // Western Line Freight
        {id:'Bhiwandi_Hub', type:'hub'},        // Warehousing Capital
        {id:'Taloja_MIDC', type:'hub'},         // Industrial Hub
        {id:'Thane_Junction', type:'road'},     // Major connector
        {id:'Pune_Expressway', type:'road'}     // Exit route
    ];

    edges = [
        // JNPT Connections
        {u:'JNPT_Port', v:'Panvel_Rail', cost:30, capacity:800},  // Rail link
        {u:'JNPT_Port', v:'Taloja_MIDC', cost:45, capacity:600},  // Road freight
        
        // Mumbai Port Connections
        {u:'Mumbai_Port', v:'Thane_Junction', cost:60, capacity:300}, // Eastern Express Hwy

        // Taloja Connections
        {u:'Taloja_MIDC', v:'Panvel_Rail', cost:20, capacity:500},
        {u:'Taloja_MIDC', v:'Bhiwandi_Hub', cost:55, capacity:700}, // Via Mumbra-Panvel

        // Panvel Connections
        {u:'Panvel_Rail', v:'Pune_Expressway', cost:15, capacity:900},

        // Bhiwandi (The central hub) Connections
        {u:'Bhiwandi_Hub', v:'Thane_Junction', cost:30, capacity:800},
        {u:'Bhiwandi_Hub', v:'Vasai_Rail', cost:40, capacity:650}, // Towards Gujarat/North

        // Thane Connections
        {u:'Thane_Junction', v:'Vasai_Rail', cost:45, capacity:400} // Ghodbunder Road
    ];

    updateLists();
    
    // Set default realistic route: Import from JNPT -> Warehouse in Bhiwandi
    document.getElementById('start-node').value = 'JNPT_Port';
    document.getElementById('end-node').value = 'Bhiwandi_Hub';
}