#ifndef ENSEMBLE_H
#define ENSEMBLE_H

#include <stdbool.h>

/**
 * @struct Ensemble
 * @brief Structure générique pour manipuler des collections d'éléments uniques (ou une pile).
 */
typedef struct {
    int* TableauElements;  // Tableau dynamique stockant les éléments (ex: IDs d'états)
    int  Capacite;         // Taille maximale allouée en mémoire
    int  TailleCourante;   // Nombre actuel d'éléments dans l'ensemble
} Ensemble;

// Fonctions de cycle de vie
Ensemble* CreerEnsemble(int CapaciteInitiale);
void DetruireEnsemble(Ensemble* UnEnsemble);

// Fonctions de manipulation d'ensemble
bool AjouterElement(Ensemble* UnEnsemble, int Element);
bool ContientElement(const Ensemble* UnEnsemble, int Element);
bool RetirerDernierElement(Ensemble* UnEnsemble, int* ElementRetire); // Fonction utile pour le comportement en Pile
bool EnsemblesSontEgaux(const Ensemble* PremierEnsemble, const Ensemble* SecondEnsemble);
void CopierEnsemble(Ensemble* Destination, const Ensemble* Source);

#endif // ENSEMBLE_H