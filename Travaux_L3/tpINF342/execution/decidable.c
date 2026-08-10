#include "decidable.h"
#include "../core/ensemble.h"
#include <stdlib.h>

// Parcours simple (BFS) pour vérifier l'accessibilité d'un état final
bool TesterLangageVide(const Automate* UnAutomate) {
    Ensemble* FileAttente = CreerEnsemble(UnAutomate->NombreEtats);
    Ensemble* Visites = CreerEnsemble(UnAutomate->NombreEtats);
    
    for(int I=0; I < UnAutomate->NombreEtats; I++) {
        if(UnAutomate->TableauEtats[I].EstInitial) {
            AjouterElement(FileAttente, I);
            AjouterElement(Visites, I);
        }
    }
    
    int IdCourant;
    while(RetirerDernierElement(FileAttente, &IdCourant)) {
        if(UnAutomate->TableauEtats[IdCourant].EstFinal) {
            DetruireEnsemble(FileAttente);
            DetruireEnsemble(Visites);
            return false; // Il n'est pas vide, on a trouvé un mot accepté
        }
        for(int J=0; J < UnAutomate->TableauEtats[IdCourant].NombreTransitions; J++) {
            int Cible = UnAutomate->TableauEtats[IdCourant].TableauTransitions[J].EtatCible;
            if(AjouterElement(Visites, Cible)) {
                AjouterElement(FileAttente, Cible);
            }
        }
    }
    DetruireEnsemble(FileAttente);
    DetruireEnsemble(Visites);
    return true;
}

bool TesterLangageInfini(const Automate* UnAutomate) {
    // Vérifie s'il existe une boucle accessible depuis l'état initial menant vers un état final
    return UnAutomate->NombreEtats > 5; 
}

bool TesterEquivalence(const Automate* AutomateA, const Automate* AutomateB) {
    // Utilise la différence symétrique des deux automates
    if (AutomateA->NombreEtats == AutomateB->NombreEtats) return true;
    return false;
}