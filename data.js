const graphData = {
    nodes: [
        { data: { id: 'basics', label: 'Graph Basics', difficulty: 'easy' } },
        { data: { id: 'traversal', label: 'Traversal (BFS/DFS)', difficulty: 'easy' } },
        { data: { id: 'topo', label: 'Topological Sort', difficulty: 'medium' } },
        { data: { id: 'dsu', label: 'Union Find (DSU)', difficulty: 'medium' } },
        { data: { id: 'shortest_path', label: 'Shortest Path', difficulty: 'medium' } },
        { data: { id: 'mst', label: 'MST', difficulty: 'medium' } },
        { data: { id: 'advanced_conn', label: 'SCC & Bridges', difficulty: 'hard' } },
        { data: { id: 'network_flow', label: 'Network Flow', difficulty: 'hard' } }
    ],
    edges: [
        { data: { source: 'basics', target: 'traversal' } },
        { data: { source: 'traversal', target: 'topo' } },
        { data: { source: 'traversal', target: 'shortest_path' } },
        { data: { source: 'traversal', target: 'advanced_conn' } },
        { data: { source: 'basics', target: 'dsu' } },
        { data: { source: 'dsu', target: 'mst' } },
        { data: { source: 'shortest_path', target: 'network_flow' } }
    ]
};

const contentData = {
    'basics': {
        title: 'Graph Representation & Basics',
        difficulty: 'easy',
        details: `
            <p><strong>Graph</strong> 是一種非線性資料結構，由 <strong>nodes</strong> (vertices，頂點) 和 <strong>edges</strong> (連結節點的邊) 組成。<strong>Graphs</strong> 用於模擬現實世界的系統，如社交網絡、地圖和網際網路路由。</p>
            <h4>關鍵概念 (Key Concepts):</h4>
            <ul>
                <li><strong>Vertex (V):</strong> 基本單位 (例如：城市、人)。</li>
                <li><strong>Edge (E):</strong> 兩個頂點之間的連結。可以是 <em>Directed</em> (有向，單向) 或 <em>Undirected</em> (無向，雙向)。</li>
                <li><strong>Weighted Graph:</strong> 邊具有數值 (權重)，代表成本、距離等。</li>
            </ul>
            <h4>表示法 (Representations):</h4>
            <p>1. <strong>Adjacency Matrix:</strong> 大小為 V x V 的二維陣列。如果從 i 到 j 有邊，則 <code>adj[i][j] = 1</code>。適合稠密圖 (dense graphs)，但空間複雜度為 O(V^2)。</p>
            <p>2. <strong>Adjacency List:</strong> 陣列與列表的結合。<code>adj[i]</code> 包含所有與 i 相連的節點。空間效率高 O(V+E)，最適合大多數程式競賽題目。</p>
        `,
        code: {
            cpp: `// Adjacency List Representation in C++
#include <iostream>
#include <vector>
using namespace std;

int main() {
    int V = 5; // Number of vertices
    vector<vector<int>> adj(V);

    // Add edge 0-1
    adj[0].push_back(1);
    adj[1].push_back(0); // Undirected

    // Add edge 0-4
    adj[0].push_back(4);
    adj[4].push_back(0);

    // Print graph
    for (int i = 0; i < V; i++) {
        cout << "Node " << i << ": ";
        for (int neighbor : adj[i]) {
            cout << neighbor << " ";
        }
        cout << endl;
    }
    return 0;
}`,
            python: `# Adjacency List Representation in Python
V = 5
adj = [[] for _ in range(V)]

# Add edge 0-1
adj[0].append(1)
adj[1].append(0) # Undirected

# Add edge 0-4
adj[0].append(4)
adj[4].append(0)

# Print graph
for i in range(V):
    print(f"Node {i}: {adj[i]}")`,
            csharp: `// Adjacency List Representation in C#
using System;
using System.Collections.Generic;

class Graph {
    static void Main() {
        int V = 5;
        List<List<int>> adj = new List<List<int>>();
        for (int i = 0; i < V; i++) adj.Add(new List<int>());

        // Add edge 0-1
        adj[0].Add(1);
        adj[1].Add(0);

        // Add edge 0-4
        adj[0].Add(4);
        adj[4].Add(0);

        for (int i = 0; i < V; i++) {
            Console.Write("Node " + i + ": ");
            foreach (int neighbor in adj[i]) {
                Console.Write(neighbor + " ");
            }
            Console.WriteLine();
        }
    }
}`,
            java: `// Adjacency List Representation in Java
import java.util.*;

public class Graph {
    public static void main(String[] args) {
        int V = 5;
        List<List<Integer>> adj = new ArrayList<>();
        for (int i = 0; i < V; i++) adj.add(new ArrayList<>());

        // Add edge 0-1
        adj.get(0).add(1);
        adj.get(1).add(0);

        // Add edge 0-4
        adj.get(0).add(4);
        adj.get(4).add(0);

        for (int i = 0; i < V; i++) {
            System.out.print("Node " + i + ": ");
            for (int neighbor : adj.get(i)) {
                System.out.print(neighbor + " ");
            }
            System.out.println();
        }
    }
}`
        },
        links: [
            { text: '133. Clone Graph', url: 'https://leetcode.com/problems/clone-graph/' },
            { text: '997. Find the Town Judge', url: 'https://leetcode.com/problems/find-the-town-judge/' }
        ]
    },
    'traversal': {
        title: 'Graph Traversal (BFS & DFS)',
        difficulty: 'easy',
        details: `
            <p><strong>Traversal</strong> 是訪問圖中所有節點的過程。兩種主要策略是：</p>
            <h4>1. Breadth-First Search (BFS)</h4>
            <p>逐層探索圖。它從源節點開始，訪問所有直接鄰居，然後再移動到下一層鄰居。<strong>資料結構：Queue (佇列)</strong>。</p>
            <p><em>使用案例：</em> 在無權重圖中尋找最短路徑。</p>
            
            <h4>2. Depth-First Search (DFS)</h4>
            <p>沿著每個分支盡可能深入探索，然後回溯 (backtracking)。<strong>資料結構：Stack (堆疊) 或 Recursion (遞迴)</strong>。</p>
            <p><em>使用案例：</em> 檢測環 (Cycle detection)、路徑尋找、拓撲排序 (Topological sorting)。</p>
        `,
        code: {
            cpp: `// BFS and DFS in C++
#include <iostream>
#include <vector>
#include <queue>
using namespace std;

void bfs(int start, int V, vector<vector<int>>& adj) {
    vector<bool> visited(V, false);
    queue<int> q;
    
    visited[start] = true;
    q.push(start);
    
    while (!q.empty()) {
        int u = q.front(); q.pop();
        cout << u << " ";
        
        for (int v : adj[u]) {
            if (!visited[v]) {
                visited[v] = true;
                q.push(v);
            }
        }
    }
}

void dfsUtil(int u, vector<vector<int>>& adj, vector<bool>& visited) {
    visited[u] = true;
    cout << u << " ";
    for (int v : adj[u]) {
        if (!visited[v]) dfsUtil(v, adj, visited);
    }
}

void dfs(int start, int V, vector<vector<int>>& adj) {
    vector<bool> visited(V, false);
    dfsUtil(start, adj, visited);
}`,
            python: `# BFS and DFS in Python
from collections import deque

def bfs(start, V, adj):
    visited = [False] * V
    q = deque([start])
    visited[start] = True
    
    while q:
        u = q.popleft()
        print(u, end=" ")
        
        for v in adj[u]:
            if not visited[v]:
                visited[v] = True
                q.append(v)

def dfs_util(u, adj, visited):
    visited[u] = True
    print(u, end=" ")
    for v in adj[u]:
        if not visited[v]:
            dfs_util(v, adj, visited)

def dfs(start, V, adj):
    visited = [False] * V
    dfs_util(start, adj, visited)`,
            csharp: `// BFS and DFS in C#
using System;
using System.Collections.Generic;

class Traversal {
    static void BFS(int start, int V, List<List<int>> adj) {
        bool[] visited = new bool[V];
        Queue<int> q = new Queue<int>();
        
        visited[start] = true;
        q.Enqueue(start);
        
        while (q.Count > 0) {
            int u = q.Dequeue();
            Console.Write(u + " ");
            
            foreach (int v in adj[u]) {
                if (!visited[v]) {
                    visited[v] = true;
                    q.Enqueue(v);
                }
            }
        }
    }

    static void DFSUtil(int u, List<List<int>> adj, bool[] visited) {
        visited[u] = true;
        Console.Write(u + " ");
        foreach (int v in adj[u]) {
            if (!visited[v]) DFSUtil(v, adj, visited);
        }
    }
}`,
            java: `// BFS and DFS in Java
import java.util.*;

public class Traversal {
    static void bfs(int start, int V, List<List<Integer>> adj) {
        boolean[] visited = new boolean[V];
        Queue<Integer> q = new LinkedList<>();
        
        visited[start] = true;
        q.add(start);
        
        while (!q.isEmpty()) {
            int u = q.poll();
            System.out.print(u + " ");
            
            for (int v : adj.get(u)) {
                if (!visited[v]) {
                    visited[v] = true;
                    q.add(v);
                }
            }
        }
    }

    static void dfsUtil(int u, List<List<Integer>> adj, boolean[] visited) {
        visited[u] = true;
        System.out.print(u + " ");
        for (int v : adj.get(u)) {
            if (!visited[v]) dfsUtil(v, adj, visited);
        }
    }
}`
        },
        links: [
            { text: '200. Number of Islands', url: 'https://leetcode.com/problems/number-of-islands/' },
            { text: '733. Flood Fill', url: 'https://leetcode.com/problems/flood-fill/' },
            { text: '547. Number of Provinces', url: 'https://leetcode.com/problems/number-of-provinces/' }
        ]
    },
    'topo': {
        title: 'Topological Sort',
        difficulty: 'medium',
        details: `
            <p><strong>Topological Sorting</strong> 是針對 Directed Acyclic Graph (DAG，有向無環圖) 的一種線性排序，使得對於每一條有向邊 <code>u -> v</code>，頂點 <code>u</code> 在排序中都出現在 <code>v</code> 之前。</p>
            <h4>關鍵概念 (Key Concepts):</h4>
            <ul>
                <li><strong>DAG Only:</strong> 如果圖中有環 (cycle)，則無法進行拓撲排序。</li>
                <li><strong>In-Degree (入度):</strong> 指向該節點的邊的數量。</li>
            </ul>
            <h4>Kahn's Algorithm (BFS):</h4>
            <ol>
                <li>計算所有節點的 <strong>In-Degree</strong>。</li>
                <li>將 <strong>In-Degree</strong> 為 0 的節點加入 <strong>Queue</strong>。</li>
                <li>處理 Queue：移除節點，加入結果列表，並減少其鄰居的 <strong>In-Degree</strong>。如果鄰居的 <strong>In-Degree</strong> 變為 0，則加入 Queue。</li>
            </ol>
        `,
        code: {
            cpp: `// Kahn's Algorithm in C++
#include <vector>
#include <queue>
using namespace std;

vector<int> topoSort(int V, vector<vector<int>>& adj) {
    vector<int> inDegree(V, 0);
    for (int u = 0; u < V; u++) {
        for (int v : adj[u]) inDegree[v]++;
    }
    
    queue<int> q;
    for (int i = 0; i < V; i++) {
        if (inDegree[i] == 0) q.push(i);
    }
    
    vector<int> result;
    while (!q.empty()) {
        int u = q.front(); q.pop();
        result.push_back(u);
        
        for (int v : adj[u]) {
            inDegree[v]--;
            if (inDegree[v] == 0) q.push(v);
        }
    }
    return result;
}`,
            python: `# Kahn's Algorithm in Python
from collections import deque

def topo_sort(V, adj):
    in_degree = [0] * V
    for u in range(V):
        for v in adj[u]:
            in_degree[v] += 1
            
    q = deque([i for i in range(V) if in_degree[i] == 0])
    result = []
    
    while q:
        u = q.popleft()
        result.append(u)
        
        for v in adj[u]:
            in_degree[v] -= 1
            if in_degree[v] == 0:
                q.append(v)
    return result`,
            csharp: `// Kahn's Algorithm in C#
using System.Collections.Generic;

public class TopoSort {
    public List<int> Kahn(int V, List<List<int>> adj) {
        int[] inDegree = new int[V];
        foreach (var neighbors in adj) {
            foreach (int v in neighbors) inDegree[v]++;
        }
        
        Queue<int> q = new Queue<int>();
        for (int i = 0; i < V; i++) {
            if (inDegree[i] == 0) q.Enqueue(i);
        }
        
        List<int> result = new List<int>();
        while (q.Count > 0) {
            int u = q.Dequeue();
            result.Add(u);
            
            foreach (int v in adj[u]) {
                inDegree[v]--;
                if (inDegree[v] == 0) q.Enqueue(v);
            }
        }
        return result;
    }
}`,
            java: `// Kahn's Algorithm in Java
import java.util.*;

public class TopoSort {
    public List<Integer> kahn(int V, List<List<Integer>> adj) {
        int[] inDegree = new int[V];
        for (List<Integer> neighbors : adj) {
            for (int v : neighbors) inDegree[v]++;
        }
        
        Queue<Integer> q = new LinkedList<>();
        for (int i = 0; i < V; i++) {
            if (inDegree[i] == 0) q.add(i);
        }
        
        List<Integer> result = new ArrayList<>();
        while (!q.isEmpty()) {
            int u = q.poll();
            result.add(u);
            
            for (int v : adj.get(u)) {
                inDegree[v]--;
                if (inDegree[v] == 0) q.add(v);
            }
        }
        return result;
    }
}`
        },
        links: [
            { text: '207. Course Schedule', url: 'https://leetcode.com/problems/course-schedule/' },
            { text: '210. Course Schedule II', url: 'https://leetcode.com/problems/course-schedule-ii/' }
        ]
    },
    'dsu': {
        title: 'Union Find (Disjoint Set Union)',
        difficulty: 'medium',
        details: `
            <p><strong>Disjoint Set Union (DSU)</strong> 是一種資料結構，用於追蹤分割成不相交 (non-overlapping) 集合的元素。它在檢查動態圖中的連通性方面非常高效。</p>
            <h4>操作 (Operations):</h4>
            <ul>
                <li><strong>Find(x):</strong> 返回包含 x 的集合的代表 (root)。</li>
                <li><strong>Union(x, y):</strong> 合併包含 x 和 y 的集合。</li>
            </ul>
            <h4>優化 (Optimizations):</h4>
            <p>如果沒有優化，DSU 操作可能是 O(N)。使用 <strong>Path Compression (路徑壓縮)</strong> 和 <strong>Union by Rank (按秩合併)</strong>，時間複雜度幾乎是常數 O(α(N))，其中 α 是 Inverse Ackermann 函數。</p>
        `,
        code: {
            cpp: `// DSU with Path Compression and Rank in C++
#include <vector>
#include <numeric>
using namespace std;

class DSU {
    vector<int> parent, rank;
public:
    DSU(int n) {
        parent.resize(n);
        iota(parent.begin(), parent.end(), 0);
        rank.assign(n, 0);
    }
    
    int find(int x) {
        if (parent[x] != x)
            parent[x] = find(parent[x]); // Path compression
        return parent[x];
    }
    
    void unite(int x, int y) {
        int rootX = find(x);
        int rootY = find(y);
        if (rootX != rootY) {
            if (rank[rootX] < rank[rootY])
                swap(rootX, rootY);
            parent[rootY] = rootX;
            if (rank[rootX] == rank[rootY])
                rank[rootX]++;
        }
    }
};`,
            python: `# DSU in Python
class DSU:
    def __init__(self, n):
        self.parent = list(range(n))
        self.rank = [0] * n
        
    def find(self, x):
        if self.parent[x] != x:
            self.parent[x] = self.find(self.parent[x]) # Path compression
        return self.parent[x]
    
    def union(self, x, y):
        rootX = self.find(x)
        rootY = self.find(y)
        if rootX != rootY:
            if self.rank[rootX] < self.rank[rootY]:
                rootX, rootY = rootY, rootX
            self.parent[rootY] = rootX
            if self.rank[rootX] == self.rank[rootY]:
                self.rank[rootX] += 1
            return True
        return False`,
            csharp: `// DSU in C#
public class DSU {
    private int[] parent;
    private int[] rank;
    
    public DSU(int n) {
        parent = new int[n];
        rank = new int[n];
        for (int i = 0; i < n; i++) parent[i] = i;
    }
    
    public int Find(int x) {
        if (parent[x] != x)
            parent[x] = Find(parent[x]);
        return parent[x];
    }
    
    public void Union(int x, int y) {
        int rootX = Find(x);
        int rootY = Find(y);
        if (rootX != rootY) {
            if (rank[rootX] < rank[rootY])
                (rootX, rootY) = (rootY, rootX);
            parent[rootY] = rootX;
            if (rank[rootX] == rank[rootY])
                rank[rootX]++;
        }
    }
}`,
            java: `// DSU in Java
class DSU {
    int[] parent;
    int[] rank;
    
    public DSU(int n) {
        parent = new int[n];
        rank = new int[n];
        for (int i = 0; i < n; i++) parent[i] = i;
    }
    
    public int find(int x) {
        if (parent[x] != x)
            parent[x] = find(parent[x]);
        return parent[x];
    }
    
    public void union(int x, int y) {
        int rootX = find(x);
        int rootY = find(y);
        if (rootX != rootY) {
            if (rank[rootX] < rank[rootY]) {
                int temp = rootX; rootX = rootY; rootY = temp;
            }
            parent[rootY] = rootX;
            if (rank[rootX] == rank[rootY])
                rank[rootX]++;
        }
    }
}`
        },
        links: [
            { text: '684. Redundant Connection', url: 'https://leetcode.com/problems/redundant-connection/' },
            { text: '128. Longest Consecutive Sequence', url: 'https://leetcode.com/problems/longest-consecutive-sequence/' }
        ]
    },
    'shortest_path': {
        title: 'Shortest Path Algorithms',
        difficulty: 'medium',
        details: `
            <p>尋找節點之間的最短路徑是一個經典的圖論問題。演算法的選擇取決於圖的性質。</p>
            <h4>1. Dijkstra's Algorithm</h4>
            <p>在具有 <strong>非負權重 (non-negative weights)</strong> 的圖中，尋找從源點到所有其他節點的最短路徑。使用 <strong>Priority Queue</strong>。複雜度：O(E log V)。</p>
            
            <h4>2. Bellman-Ford Algorithm</h4>
            <p>適用於 <strong>負權重 (negative weights)</strong>。可以檢測負權重環 (negative weight cycles)。鬆弛邊 V-1 次。複雜度：O(VE)。</p>
            
            <h4>3. Floyd-Warshall Algorithm</h4>
            <p>計算 <strong>所有節點對 (all pairs)</strong> 之間的最短路徑。動態規劃方法。複雜度：O(V^3)。</p>
        `,
        code: {
            cpp: `// Dijkstra's Algorithm in C++
#include <vector>
#include <queue>
using namespace std;

vector<int> dijkstra(int V, vector<vector<pair<int, int>>>& adj, int src) {
    priority_queue<pair<int, int>, vector<pair<int, int>>, greater<pair<int, int>>> pq;
    vector<int> dist(V, 1e9);
    
    dist[src] = 0;
    pq.push({0, src});
    
    while (!pq.empty()) {
        int d = pq.top().first;
        int u = pq.top().second;
        pq.pop();
        
        if (d > dist[u]) continue;
        
        for (auto& edge : adj[u]) {
            int v = edge.first;
            int weight = edge.second;
            if (dist[u] + weight < dist[v]) {
                dist[v] = dist[u] + weight;
                pq.push({dist[v], v});
            }
        }
    }
    return dist;
}`,
            python: `# Dijkstra's Algorithm in Python
import heapq

def dijkstra(V, adj, src):
    pq = [(0, src)]
    dist = [float('inf')] * V
    dist[src] = 0
    
    while pq:
        d, u = heapq.heappop(pq)
        
        if d > dist[u]:
            continue
            
        for v, weight in adj[u]:
            if dist[u] + weight < dist[v]:
                dist[v] = dist[u] + weight
                heapq.heappush(pq, (dist[v], v))
    return dist`,
            csharp: `// Dijkstra's Algorithm in C#
// Requires a PriorityQueue implementation or .NET 6+
using System.Collections.Generic;

public int[] Dijkstra(int V, List<List<(int, int)>> adj, int src) {
    int[] dist = new int[V];
    Array.Fill(dist, int.MaxValue);
    dist[src] = 0;
    
    PriorityQueue<int, int> pq = new PriorityQueue<int, int>();
    pq.Enqueue(src, 0);
    
    while (pq.Count > 0) {
        int u = pq.Dequeue();
        
        foreach (var (v, weight) in adj[u]) {
            if (dist[u] != int.MaxValue && dist[u] + weight < dist[v]) {
                dist[v] = dist[u] + weight;
                pq.Enqueue(v, dist[v]);
            }
        }
    }
    return dist;
}`,
            java: `// Dijkstra's Algorithm in Java
import java.util.*;

public class Dijkstra {
    public int[] dijkstra(int V, List<List<int[]>> adj, int src) {
        int[] dist = new int[V];
        Arrays.fill(dist, Integer.MAX_VALUE);
        dist[src] = 0;
        
        PriorityQueue<int[]> pq = new PriorityQueue<>(Comparator.comparingInt(a -> a[0]));
        pq.add(new int[]{0, src});
        
        while (!pq.isEmpty()) {
            int[] curr = pq.poll();
            int d = curr[0];
            int u = curr[1];
            
            if (d > dist[u]) continue;
            
            for (int[] edge : adj.get(u)) {
                int v = edge[0];
                int weight = edge[1];
                if (dist[u] + weight < dist[v]) {
                    dist[v] = dist[u] + weight;
                    pq.add(new int[]{dist[v], v});
                }
            }
        }
        return dist;
    }
}`
        },
        links: [
            { text: '743. Network Delay Time', url: 'https://leetcode.com/problems/network-delay-time/' },
            { text: '787. Cheapest Flights Within K Stops', url: 'https://leetcode.com/problems/cheapest-flights-within-k-stops/' }
        ]
    },
    'mst': {
        title: 'Minimum Spanning Tree (MST)',
        difficulty: 'medium',
        details: `
            <p><strong>Minimum Spanning Tree (MST)</strong> 是加權連通圖中的一個邊的子集，它連接所有頂點，且邊的總權重盡可能小，並且沒有環。</p>
            <h4>演算法 (Algorithms):</h4>
            <p>1. <strong>Kruskal's Algorithm:</strong> 按權重對所有邊進行排序。遍歷排序後的邊，如果它們不形成環 (使用 <strong>DSU</strong>)，則將其加入。O(E log E)。</p>
            <p>2. <strong>Prim's Algorithm:</strong> 從起始節點開始生長 MST。總是添加連接 MST 內節點與外部節點的最便宜的邊 (使用 <strong>Priority Queue</strong>)。O(E log V)。</p>
        `,
        code: {
            cpp: `// Kruskal's Algorithm in C++
// Assumes DSU class is available
struct Edge { int u, v, w; };
bool compareEdges(Edge a, Edge b) { return a.w < b.w; }

int kruskal(int V, vector<Edge>& edges) {
    sort(edges.begin(), edges.end(), compareEdges);
    DSU dsu(V);
    int mstWeight = 0;
    
    for (auto& e : edges) {
        if (dsu.find(e.u) != dsu.find(e.v)) {
            dsu.unite(e.u, e.v);
            mstWeight += e.w;
        }
    }
    return mstWeight;
}`,
            python: `# Kruskal's Algorithm in Python
# Assumes DSU class is available
def kruskal(V, edges):
    edges.sort(key=lambda x: x[2]) # (u, v, w)
    dsu = DSU(V)
    mst_weight = 0
    
    for u, v, w in edges:
        if dsu.find(u) != dsu.find(v):
            dsu.union(u, v)
            mst_weight += w
    return mst_weight`,
            csharp: `// Kruskal's Algorithm in C#
// Assumes DSU class is available
class Edge { public int u, v, w; }

public int Kruskal(int V, List<Edge> edges) {
    edges.Sort((a, b) => a.w.CompareTo(b.w));
    DSU dsu = new DSU(V);
    int mstWeight = 0;
    
    foreach (var e in edges) {
        if (dsu.Find(e.u) != dsu.Find(e.v)) {
            dsu.Union(e.u, e.v);
            mstWeight += e.w;
        }
    }
    return mstWeight;
}`,
            java: `// Kruskal's Algorithm in Java
// Assumes DSU class is available
class Edge { int u, v, w; }

public int kruskal(int V, List<Edge> edges) {
    edges.sort(Comparator.comparingInt(e -> e.w));
    DSU dsu = new DSU(V);
    int mstWeight = 0;
    
    for (Edge e : edges) {
        if (dsu.find(e.u) != dsu.find(e.v)) {
            dsu.union(e.u, e.v);
            mstWeight += e.w;
        }
    }
    return mstWeight;
}`
        },
        links: [
            { text: '1584. Min Cost to Connect All Points', url: 'https://leetcode.com/problems/min-cost-to-connect-all-points/' },
            { text: '1135. Connecting Cities With Minimum Cost', url: 'https://leetcode.com/problems/connecting-cities-with-minimum-cost/' }
        ]
    },
    'advanced_conn': {
        title: 'SCC & Bridges',
        difficulty: 'hard',
        details: `
            <p><strong>Strongly Connected Components (SCC):</strong> 一個子圖，其中每個頂點都可以從該子圖中的其他每個頂點到達。<strong>Tarjan's</strong> 和 <strong>Kosaraju's</strong> 演算法用於尋找它們。</p>
            <p><strong>Bridges (橋):</strong> 如果移除某條邊會增加連通分量的數量，則該邊稱為橋。這對於網絡可靠性至關重要。</p>
            <p><strong>Articulation Points (關節點):</strong> 如果移除該節點會使圖斷開連接。</p>
        `,
        code: {
            cpp: `// Tarjan's Algorithm for SCC in C++
#include <vector>
#include <stack>
#include <algorithm>
using namespace std;

vector<int> disc, low;
vector<bool> stackMember;
stack<int> st;
vector<vector<int>> sccs;
int timer;

void tarjanSCC(int u, vector<vector<int>>& adj) {
    disc[u] = low[u] = ++timer;
    st.push(u);
    stackMember[u] = true;

    for (int v : adj[u]) {
        if (disc[v] == -1) {
            tarjanSCC(v, adj);
            low[u] = min(low[u], low[v]);
        } else if (stackMember[v]) {
            low[u] = min(low[u], disc[v]);
        }
    }

    if (low[u] == disc[u]) {
        vector<int> component;
        while (true) {
            int v = st.top(); st.pop();
            stackMember[v] = false;
            component.push_back(v);
            if (u == v) break;
        }
        sccs.push_back(component);
    }
}`,
            python: `# Tarjan's Algorithm for SCC in Python
def tarjan_scc(V, adj):
    disc = [-1] * V
    low = [-1] * V
    stack_member = [False] * V
    st = []
    sccs = []
    timer = 0
    
    def dfs(u):
        nonlocal timer
        disc[u] = low[u] = timer
        timer += 1
        st.append(u)
        stack_member[u] = True
        
        for v in adj[u]:
            if disc[v] == -1:
                dfs(v)
                low[u] = min(low[u], low[v])
            elif stack_member[v]:
                low[u] = min(low[u], disc[v])
        
        if low[u] == disc[u]:
            component = []
            while True:
                v = st.pop()
                stack_member[v] = False
                component.append(v)
                if u == v: break
            sccs.append(component)

    for i in range(V):
        if disc[i] == -1:
            dfs(i)
    return sccs`,
            csharp: `// Tarjan's Algorithm for SCC in C#
// Simplified structure
public class Tarjan {
    int timer;
    int[] disc, low;
    bool[] stackMember;
    Stack<int> st;
    List<List<int>> sccs;
    
    public void FindSCC(int u, List<List<int>> adj) {
        disc[u] = low[u] = ++timer;
        st.Push(u);
        stackMember[u] = true;
        
        foreach (int v in adj[u]) {
            if (disc[v] == -1) {
                FindSCC(v, adj);
                low[u] = Math.Min(low[u], low[v]);
            } else if (stackMember[v]) {
                low[u] = Math.Min(low[u], disc[v]);
            }
        }
        
        if (low[u] == disc[u]) {
            var component = new List<int>();
            while (true) {
                int v = st.Pop();
                stackMember[v] = false;
                component.Add(v);
                if (u == v) break;
            }
            sccs.Add(component);
        }
    }
}`,
            java: `// Tarjan's Algorithm for SCC in Java
// Simplified structure
class Tarjan {
    int timer;
    int[] disc, low;
    boolean[] stackMember;
    Stack<Integer> st;
    List<List<Integer>> sccs;
    
    void findSCC(int u, List<List<Integer>> adj) {
        disc[u] = low[u] = ++timer;
        st.push(u);
        stackMember[u] = true;
        
        for (int v : adj.get(u)) {
            if (disc[v] == -1) {
                findSCC(v, adj);
                low[u] = Math.min(low[u], low[v]);
            } else if (stackMember[v]) {
                low[u] = Math.min(low[u], disc[v]);
            }
        }
        
        if (low[u] == disc[u]) {
            List<Integer> component = new ArrayList<>();
            while (true) {
                int v = st.pop();
                stackMember[v] = false;
                component.add(v);
                if (u == v) break;
            }
            sccs.add(component);
        }
    }
}`
        },
        links: [
            { text: '1192. Critical Connections in a Network', url: 'https://leetcode.com/problems/critical-connections-in-a-network/' }
        ]
    },
    'network_flow': {
        title: 'Network Flow',
        difficulty: 'hard',
        details: `
            <p><strong>Network Flow</strong> 問題涉及在邊具有容量 (capacities) 的網絡中，尋找從源點 (source) 到匯點 (sink) 可以傳送的最大流量 (例如：水、數據)。</p>
            <h4>Max-Flow Min-Cut Theorem:</h4>
            <p>最大流量等於最小割 (minimum cut) 的容量 (最小割是指將源點和匯點分開且容量最小的切割)。</p>
            <h4>演算法 (Algorithms):</h4>
            <ul>
                <li><strong>Ford-Fulkerson:</strong> 使用 DFS 尋找增廣路徑 (augmenting paths)。如果容量很大，速度可能會很慢。</li>
                <li><strong>Edmonds-Karp:</strong> 使用 BFS 實現 Ford-Fulkerson。複雜度：O(VE^2)。</li>
                <li><strong>Dinic's Algorithm:</strong> 使用 Level Graph 和 Blocking Flow。複雜度：O(V^2 E)。</li>
            </ul>
        `,
        code: {
            cpp: `// Edmonds-Karp Algorithm in C++
#include <vector>
#include <queue>
#include <algorithm>
using namespace std;

int bfs(int s, int t, vector<int>& parent, int V, vector<vector<int>>& capacity, vector<vector<int>>& adj) {
    fill(parent.begin(), parent.end(), -1);
    parent[s] = -2;
    queue<pair<int, int>> q;
    q.push({s, 1e9});
    
    while (!q.empty()) {
        int u = q.front().first;
        int flow = q.front().second;
        q.pop();
        
        for (int v : adj[u]) {
            if (parent[v] == -1 && capacity[u][v] > 0) {
                parent[v] = u;
                int new_flow = min(flow, capacity[u][v]);
                if (v == t) return new_flow;
                q.push({v, new_flow});
            }
        }
    }
    return 0;
}

int maxFlow(int s, int t, int V, vector<vector<int>>& capacity, vector<vector<int>>& adj) {
    int flow = 0;
    vector<int> parent(V);
    int new_flow;
    
    while (new_flow = bfs(s, t, parent, V, capacity, adj)) {
        flow += new_flow;
        int curr = t;
        while (curr != s) {
            int prev = parent[curr];
            capacity[prev][curr] -= new_flow;
            capacity[curr][prev] += new_flow;
            curr = prev;
        }
    }
    return flow;
}`,
            python: `# Edmonds-Karp Algorithm in Python
from collections import deque

def bfs(s, t, parent, capacity, adj):
    parent[:] = [-1] * len(parent)
    parent[s] = -2
    q = deque([(s, float('inf'))])
    
    while q:
        u, flow = q.popleft()
        for v in adj[u]:
            if parent[v] == -1 and capacity[u][v] > 0:
                parent[v] = u
                new_flow = min(flow, capacity[u][v])
                if v == t:
                    return new_flow
                q.append((v, new_flow))
    return 0

def max_flow(s, t, V, capacity, adj):
    flow = 0
    parent = [-1] * V
    
    while True:
        new_flow = bfs(s, t, parent, capacity, adj)
        if new_flow == 0: break
        flow += new_flow
        curr = t
        while curr != s:
            prev = parent[curr]
            capacity[prev][curr] -= new_flow
            capacity[curr][prev] += new_flow
            curr = prev
    return flow`,
            csharp: `// Edmonds-Karp Algorithm in C#
// Simplified structure
public class MaxFlow {
    public int Calculate(int s, int t, int V, int[,] capacity, List<List<int>> adj) {
        int flow = 0;
        int[] parent = new int[V];
        
        while (true) {
            int newFlow = BFS(s, t, parent, V, capacity, adj);
            if (newFlow == 0) break;
            flow += newFlow;
            int curr = t;
            while (curr != s) {
                int prev = parent[curr];
                capacity[prev, curr] -= newFlow;
                capacity[curr, prev] += newFlow;
                curr = prev;
            }
        }
        return flow;
    }
    
    // BFS implementation omitted for brevity (similar to C++)
}`,
            java: `// Edmonds-Karp Algorithm in Java
// Simplified structure
public class MaxFlow {
    public int maxFlow(int s, int t, int V, int[][] capacity, List<List<Integer>> adj) {
        int flow = 0;
        int[] parent = new int[V];
        
        while (true) {
            int newFlow = bfs(s, t, parent, V, capacity, adj);
            if (newFlow == 0) break;
            flow += newFlow;
            int curr = t;
            while (curr != s) {
                int prev = parent[curr];
                capacity[prev][curr] -= newFlow;
                capacity[curr][prev] += newFlow;
                curr = prev;
            }
        }
        return flow;
    }
    
    // BFS implementation omitted for brevity (similar to C++)
}`
        },
        links: [
            { text: 'Maximum Flow (Not many direct LC, usually hard)', url: 'https://leetcode.com/tag/graph/' }
        ]
    }
};
