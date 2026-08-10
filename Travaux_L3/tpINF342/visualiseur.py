import json
import sys
import networkx as nx
import matplotlib.pyplot as plt

def dessiner_automate(chemin_json):
    try:
        # 1. Charger les données exportées par le code C
        with open(chemin_json, 'r', encoding='utf-8') as fichier:
            donnees = json.load(fichier)
    except FileNotFoundError:
        print(f"Erreur : fichier '{chemin_json}' non trouvé")
        sys.exit(1)
    except json.JSONDecodeError:
        print(f"Erreur : le fichier '{chemin_json}' n'est pas un JSON valide")
        sys.exit(1)
    
    # 2. Initialiser un graphe orienté avec NetworkX
    G = nx.DiGraph()
    
    couleurs_noeuds = []
    labels_noeuds = {}
    liste_noeuds = []
    
    # Parcourir les états pour configurer le visuel des nœuds
    for etat in donnees['etats']:
        id_etat = etat['id']
        G.add_node(id_etat)
        liste_noeuds.append(id_etat)
        
        # Définir les étiquettes (ex: "q0 (Départ)")
        label = f"q{id_etat}"
        if etat['initial']: label += "\n[Init]"
        if etat['final']: label += "\n[Final]"
        labels_noeuds[id_etat] = label
        
        # Colorer les nœuds pour les distinguer facilement
        if etat['initial'] and etat['final']:
            couleurs_noeuds.append('lightgreen') # Vert si initial et final (sans le #)
        elif etat['initial']:
            couleurs_noeuds.append('#6495ED') # Bleu pour l'état initial
        elif etat['final']:
            couleurs_noeuds.append('#FF6347') # Rouge/Orange pour l'état final
        else:
            couleurs_noeuds.append('#E0E0E0') # Gris pour les états normaux

    # 3. Ajouter les transitions (les arcs)
    labels_arcs = {}
    for etat in donnees['etats']:
        source = etat['id']
        for trans in etat['transitions']:
            cible = trans['cible']
            symbole = trans['symbole']
            
            # Si une transition existe déjà entre ces deux nœuds, on fusionne les symboles (ex: "a, b")
            if (source, cible) in labels_arcs:
                labels_arcs[(source, cible)] += f", {symbole}"
            else:
                G.add_edge(source, cible)
                labels_arcs[(source, cible)] = symbole

    # 4. Calculer la disposition automatique des nœuds (Layout en cercle pour la clarté)
    position = nx.circular_layout(G)
    
    # 5. Dessiner les éléments du graphe
    plt.figure(figsize=(8, 6))
    titre = chemin_json.replace('automate_', '').replace('.json', '').upper()
    plt.title(f"Visualisation de l'Automate ({titre})", fontsize=14, fontweight='bold')
    
    # Dessin des nœuds
    nx.draw_networkx_nodes(G, position, nodelist=liste_noeuds, node_color=couleurs_noeuds, node_size=1500, edgecolors='black')
    
    # Dessin des étiquettes des nœuds
    nx.draw_networkx_labels(G, position, labels=labels_noeuds, font_size=10, font_weight='bold')
    
    # Dessin des flèches et de leurs étiquettes (avec gestion propre des boucles)
    for source, cible in G.edges():
        symbole = labels_arcs[(source, cible)]
        
        if source == cible:
            # 1. Dessiner la boucle sur soi-même avec une forte courbure
            nx.draw_networkx_edges(
                G, position, edgelist=[(source, cible)],
                edge_color='black', arrows=True, arrowsize=20, node_size=1500,
                connectionstyle='arc3,rad=0.5'
            )
            # 2. Placer l'étiquette manuellement juste au-dessus de la boucle
            x, y = position[source]
            plt.text(
                x, y + 0.12,          # Décalage vertical au-dessus du nœud
                s=symbole,
                fontsize=12, color='darkred', fontweight='bold',
                horizontalalignment='center', verticalalignment='center',
                bbox=dict(facecolor='white', edgecolor='none', alpha=0.8, pad=2) # Fond blanc pour la lisibilité
            )
        else:
            # Dessin normal pour les arcs entre deux nœuds différents
            nx.draw_networkx_edges(
                G, position, edgelist=[(source, cible)],
                edge_color='black', arrows=True, arrowsize=20, node_size=1500,
                connectionstyle='arc3,rad=0.15'
            )
            # Dessiner l'étiquette au milieu de l'arc courbe
            nx.draw_networkx_edge_labels(
                G, position, edge_labels={(source, cible): symbole},
                font_size=12, font_color='darkred', rotate=False
            )
    
    # Affichage de la fenêtre graphique
    plt.axis('off')
    plt.tight_layout()
    plt.show()

if __name__ == "__main__":
    # Récupérer le nom du fichier JSON en argument, par défaut "automate.json"
    fichier_json = sys.argv[1] if len(sys.argv) > 1 else "automate.json"
    dessiner_automate(fichier_json)
