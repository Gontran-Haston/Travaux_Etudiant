#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include "core/automate.h"
#include "transforms/determinisation.h"
#include "execution/reconnaissance.h"

/**
 * Exporte un automate au format JSON pour visualisation
 */
void ExporterAutomate(const Automate* UnAutomate, const char* NomFichier) {
    FILE* fichier = fopen(NomFichier, "w");
    if (!fichier) {
        printf("Erreur : impossible de creer le fichier %s\n", NomFichier);
        return;
    }
    
    fprintf(fichier, "{\n  \"etats\": [\n");
    
    for (int i = 0; i < UnAutomate->NombreEtats; i++) {
        Etat etat = UnAutomate->TableauEtats[i];
        
        fprintf(fichier, "    {\n");
        fprintf(fichier, "      \"id\": %d,\n", etat.IdentifiantEtat);
        fprintf(fichier, "      \"initial\": %s,\n", etat.EstInitial ? "true" : "false");
        fprintf(fichier, "      \"final\": %s,\n", etat.EstFinal ? "true" : "false");
        fprintf(fichier, "      \"transitions\": [\n");
        
        for (int j = 0; j < etat.NombreTransitions; j++) {
            Transition trans = etat.TableauTransitions[j];
            fprintf(fichier, "        {\n");
            fprintf(fichier, "          \"cible\": %d,\n", trans.EtatCible);
            
            // Afficher epsilon ou le symbole
            if (trans.SymboleTransition == EPSILON) {
                fprintf(fichier, "          \"symbole\": \"ε\"\n");
            } else {
                fprintf(fichier, "          \"symbole\": \"%c\"\n", trans.SymboleTransition);
            }
            fprintf(fichier, "        }");
            
            if (j < etat.NombreTransitions - 1) fprintf(fichier, ",");
            fprintf(fichier, "\n");
        }
        
        fprintf(fichier, "      ]\n");
        fprintf(fichier, "    }");
        
        if (i < UnAutomate->NombreEtats - 1) fprintf(fichier, ",");
        fprintf(fichier, "\n");
    }
    
    fprintf(fichier, "  ]\n}\n");
    fclose(fichier);
    printf("   Automate exporté vers '%s'\n", NomFichier);
}

/**
 * Lance le visualiseur Python pour afficher l'automate
 */
void VisualiserAutomate(const char* NomFichier) {
    char commande[512];
    
    // Vérifier si Python est disponible
    if (system("python3 --version > /dev/null 2>&1") != 0) {
        printf("Avertissement : Python3 n'est pas disponible. Impossible de visualiser l'automate.\n");
        return;
    }
    
    // Lancer le visualiseur
    snprintf(commande, sizeof(commande), "python3 visualiseur.py %s 2>/dev/null", NomFichier);
    printf("   Lancement du visualiseur...\n");
    system(commande);
}

int main() {
    printf("=== Gestionnaire d'Automates Finis Non-deterministes ===\n\n");
    
    char alphabet[256];
    int nbEtats, nbTransitions, nbMotsTest;
    
    // 1. Saisie de l'alphabet
    printf("1. Entrez l'alphabet (ex: ab, abc, ...) : ");
    fgets(alphabet, sizeof(alphabet), stdin);
    // Supprimer le caractère de saut de ligne
    alphabet[strcspn(alphabet, "\n")] = 0;
    
    if (strlen(alphabet) == 0) {
        printf("Erreur : alphabet vide !\n");
        return 1;
    }
    
    // Créer l'automate
    Automate* MonAfn = CreerAutomate(alphabet);
    printf("   Alphabet defini : '%s'\n\n", alphabet);
    
    // 2. Saisie du nombre d'états
    printf("2. Nombre d'etats de l'AFN : ");
    scanf("%d", &nbEtats);
    getchar(); // Consommer le saut de ligne
    
    if (nbEtats <= 0) {
        printf("Erreur : nombre d'etats invalide !\n");
        return 1;
    }
    
    // 3. Ajouter les états et définir initial/final
    printf("\n3. Definition des etats :\n");
    int* TabEtats = (int*)malloc(nbEtats * sizeof(int));
    
    for (int i = 0; i < nbEtats; i++) {
        int estInitial, estFinal;
        printf("   Etat Q%d :\n", i);
        printf("      Est-il initial ? (1=oui, 0=non) : ");
        scanf("%d", &estInitial);
        printf("      Est-il final ? (1=oui, 0=non) : ");
        scanf("%d", &estFinal);
        getchar(); // Consommer le saut de ligne
        
        TabEtats[i] = AjouterEtat(MonAfn, estInitial == 1, estFinal == 1);
    }
    printf("   AFN cree avec %d etats.\n\n", MonAfn->NombreEtats);
    
    // Export et visualisation de l'AFN
    printf("   Export de l'AFN...\n");
    ExporterAutomate(MonAfn, "automate_afn.json");
    
    char reponse;
    printf("   Visualiser l'AFN ? (o/n) : ");
    scanf("%c", &reponse);
    getchar(); // Consommer la saut de ligne
    if (reponse == 'o' || reponse == 'O') {
        VisualiserAutomate("automate_afn.json");
    }
    printf("\n");
    
    // 4. Saisie des transitions
    printf("4. Definition des transitions :\n");
    printf("   Nombre de transitions : ");
    scanf("%d", &nbTransitions);
    getchar(); // Consommer le saut de ligne
    
    for (int i = 0; i < nbTransitions; i++) {
        int source, cible;
        char symbole[10];
        
        printf("   Transition %d :\n", i + 1);
        printf("      Etat source (0-%d) : ", nbEtats - 1);
        scanf("%d", &source);
        printf("      Etat cible (0-%d) : ", nbEtats - 1);
        scanf("%d", &cible);
        printf("      Symbole (ou 'e' pour epsilon) : ");
        scanf("%s", symbole);
        getchar(); // Consommer le saut de ligne
        
        if (source >= 0 && source < nbEtats && cible >= 0 && cible < nbEtats) {
            char sym = (strcmp(symbole, "e") == 0) ? EPSILON : symbole[0];
            AjouterTransition(MonAfn, TabEtats[source], TabEtats[cible], sym);
        } else {
            printf("      Erreur : indices invalides, transition ignoree.\n");
        }
    }
    printf("   %d transitions ajoutees.\n\n", nbTransitions);
    
    // 5. Déterminisation
    printf("5. Determinisation de l'AFN en AFD...\n");
    Automate* MonAfd = DeterminiserAutomate(MonAfn);
    printf("   AFD genere avec %d etats.\n\n", MonAfd->NombreEtats);
    
    // Export et visualisation de l'AFD
    printf("   Export de l'AFD...\n");
    ExporterAutomate(MonAfd, "automate_afd.json");
    
    printf("   Visualiser l'AFD ? (o/n) : ");
    scanf("%c", &reponse);
    getchar(); // Consommer le saut de ligne
    if (reponse == 'o' || reponse == 'O') {
        VisualiserAutomate("automate_afd.json");
    }
    printf("\n");
    
    // 6. Test de reconnaissance de mots
    printf("6. Test de reconnaissance de mots :\n");
    printf("   Nombre de mots a tester : ");
    scanf("%d", &nbMotsTest);
    getchar(); // Consommer le saut de ligne
    
    for (int i = 0; i < nbMotsTest; i++) {
        char mot[256];
        printf("   Mot %d : ", i + 1);
        fgets(mot, sizeof(mot), stdin);
        // Supprimer le saut de ligne
        mot[strcspn(mot, "\n")] = 0;
        
        bool resultat = ReconnaitreMot(MonAfd, mot);
        printf("      '%s' est-il reconnu ? -> %s\n", 
               strlen(mot) == 0 ? "(mot vide)" : mot, 
               resultat ? "OUI" : "NON");
    }
    
    // 7. Libération de la mémoire
    printf("\n=== Fin de l'execution ===\n");
    free(TabEtats);
    DetruireAutomate(MonAfn);
    DetruireAutomate(MonAfd);
    
    return 0;
}