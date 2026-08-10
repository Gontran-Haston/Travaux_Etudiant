#ifndef AUTOMATE_H
#define AUTOMATE_H

#include <stdbool.h>

#define EPSILON '\0' // Constante représentant une transition spontanée epsilon

/**
 * @struct Transition
 * @brief Représente un arc orienté vers un état cible via un symbole.
 */
typedef struct {
    int  EtatCible;       // Identifiant de l'état d'arrivée
    char SymboleTransition; // Caractère de l'alphabet ou EPSILON
} Transition;

/**
 * @struct Etat
 * @brief Représente un nœud de l'automate.
 */
typedef struct {
    int          IdentifiantEtat;    // ID unique de l'état
    bool         EstInitial;         // Indicateur d'état de départ
    bool         EstFinal;           // Indicateur d'état d'acceptation
    Transition*  TableauTransitions; // Tableau dynamique des arcs sortants
    int          NombreTransitions;  // Nombre de transitions sortantes
    int          CapaciteTransitions;// Espace mémoire alloué pour les transitions
} Etat;

/**
 * @struct Automate
 * @brief Structure globale du graphe de l'automate (AFN ou AFD).
 */
typedef struct {
    Etat*  TableauEtats;   // Tableau de tous les états de l'automate
    int    NombreEtats;    // Nombre total d'états
    char*  Alphabet;       // Chaîne contenant les symboles valides (ex: "ab")
    int    TailleAlphabet; // Nombre de symboles dans l'alphabet
} Automate;

// Fonctions de cycle de vie
Automate* CreerAutomate(const char* AlphabetInitial);
void DetruireAutomate(Automate* UnAutomate);

// Fonctions de construction
int  AjouterEtat(Automate* UnAutomate, bool EstInitial, bool EstFinal);
void AjouterTransition(Automate* UnAutomate, int EtatSource, int EtatCible, char Symbole);
char *mon_strdup(const char *src);
#endif // AUTOMATE_H