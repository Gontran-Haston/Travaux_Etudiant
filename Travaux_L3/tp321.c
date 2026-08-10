#include <stdio.h>
#include <stdbool.h>

#define V 5 // Nombre de sommets

// Fonction pour vérifier si un sous-ensemble de sommets est un Vertex Cover
bool is_vertex_cover(int graph[V][V], int subset[], int k) {
    bool edges[V][V] = {false};
    
    // On marque toutes les arêtes couvertes par les sommets du sous-ensemble
    for (int i = 0; i < k; i++) {
        int u = subset[i];
        for (int v = 0; v < V; v++) {
            if (graph[u][v]) {
                edges[u][v] = true;
                edges[v][u] = true;
            }
        }
    }

    // On vérifie s'il reste une arête non couverte
    for (int i = 0; i < V; i++) {
        for (int j = i + 1; j < V; j++) {
            if (graph[i][j] && !edges[i][j]) {
                return false;
            }
        }
    }
    return true;
}

// Fonction récursive pour tester les combinaisons
bool find_cover(int graph[V][V], int subset[], int start, int k, int current_size) {
    if (current_size == k) {
        return is_vertex_cover(graph, subset, k);
    }

    for (int i = start; i < V; i++) {
        subset[current_size] = i;
        if (find_cover(graph, subset, i + 1, k, current_size + 1)) {
            return true;
        }
    }
    return false;
}

int main() {
    // Représentation du graphe par matrice d'adjacence
    int graph[V][V] = {
        {0, 1, 1, 1, 0},
        {1, 0, 0, 0, 0},
        {1, 0, 0, 0, 1},
        {1, 0, 0, 0, 1},
        {0, 0, 1, 1, 0}
    };

    int subset[V];
    printf("Recherche du Vertex Cover minimum...\n");

    // On teste pour k allant de 1 à V
    for (int k = 1; k <= V; k++) {
        if (find_cover(graph, subset, 0, k, 0)) {
            printf("Vertex Cover minimum trouve avec k = %d\n", k);
            printf("Sommets : ");
            for (int i = 0; i < k; i++) printf("%d ", subset[i]);
            printf("\n");
            break; 
        }
    }

    return 0;
}
