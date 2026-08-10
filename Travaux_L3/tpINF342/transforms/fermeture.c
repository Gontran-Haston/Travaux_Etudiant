#include "fermeture.h"
#include <stdlib.h>

Ensemble* CalculerEpsilonFermeture(const Automate* UnAutomate, const Ensemble* EnsembleDepart) {
    Ensemble* ResultatFermeture = CreerEnsemble(UnAutomate->NombreEtats);
    Ensemble* PileExploration = CreerEnsemble(UnAutomate->NombreEtats);
    
    // Initialisation : on pousse tous les états de départ dans la pile et le résultat
    for (int I = 0; I < EnsembleDepart->TailleCourante; I++) {
        int IdEtat = EnsembleDepart->TableauElements[I];
        AjouterElement(ResultatFermeture, IdEtat);
        AjouterElement(PileExploration, IdEtat);
    }
    
    int EtatCourantId;
    // Tant que la pile d'exploration n'est pas vide
    while (RetirerDernierElement(PileExploration, &EtatCourantId)) {
        Etat EtatCourant = UnAutomate->TableauEtats[EtatCourantId];
        
        // On parcourt toutes les transitions de l'état courant
        for (int J = 0; J < EtatCourant.NombreTransitions; J++) {
            Transition TransitionCourante = EtatCourant.TableauTransitions[J];
            
            // Si la transition est un Epsilon (spontanée)
            if (TransitionCourante.SymboleTransition == EPSILON) {
                // Si l'état cible n'est pas encore dans le résultat
                if (AjouterElement(ResultatFermeture, TransitionCourante.EtatCible)) {
                    // On l'ajoute à la pile pour explorer ses propres transitions Epsilon
                    AjouterElement(PileExploration, TransitionCourante.EtatCible);
                }
            }
        }
    }
    
    DetruireEnsemble(PileExploration);
    return ResultatFermeture;
}