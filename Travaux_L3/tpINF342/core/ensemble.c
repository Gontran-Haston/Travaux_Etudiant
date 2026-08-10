#include "ensemble.h"
#include <stdlib.h>

Ensemble* CreerEnsemble(int CapaciteInitiale) {
    Ensemble* NouveauEnsemble = (Ensemble*)malloc(sizeof(Ensemble));
    if (!NouveauEnsemble) return NULL;
    
    NouveauEnsemble->TableauElements = (int*)malloc(CapaciteInitiale * sizeof(int));
    NouveauEnsemble->Capacite = CapaciteInitiale;
    NouveauEnsemble->TailleCourante = 0;
    return NouveauEnsemble;
}

void DetruireEnsemble(Ensemble* UnEnsemble) {
    if (UnEnsemble) {
        free(UnEnsemble->TableauElements);
        free(UnEnsemble);
    }
}

bool ContientElement(const Ensemble* UnEnsemble, int Element) {
    for (int I = 0; I < UnEnsemble->TailleCourante; I++) {
        if (UnEnsemble->TableauElements[I] == Element) {
            return true;
        }
    }
    return false;
}

bool AjouterElement(Ensemble* UnEnsemble, int Element) {
    if (ContientElement(UnEnsemble, Element)) return false; // Évite les doublons
    
    // Redimensionnement si nécessaire
    if (UnEnsemble->TailleCourante >= UnEnsemble->Capacite) {
        UnEnsemble->Capacite *= 2;
        UnEnsemble->TableauElements = (int*)realloc(UnEnsemble->TableauElements, UnEnsemble->Capacite * sizeof(int));
    }
    
    UnEnsemble->TableauElements[UnEnsemble->TailleCourante] = Element;
    UnEnsemble->TailleCourante++;
    return true;
}

bool RetirerDernierElement(Ensemble* UnEnsemble, int* ElementRetire) {
    if (UnEnsemble->TailleCourante == 0) return false;
    
    UnEnsemble->TailleCourante--;
    *ElementRetire = UnEnsemble->TableauElements[UnEnsemble->TailleCourante];
    return true;
}

bool EnsemblesSontEgaux(const Ensemble* PremierEnsemble, const Ensemble* SecondEnsemble) {
    if (PremierEnsemble->TailleCourante != SecondEnsemble->TailleCourante) return false;
    
    for (int I = 0; I < PremierEnsemble->TailleCourante; I++) {
        if (!ContientElement(SecondEnsemble, PremierEnsemble->TableauElements[I])) {
            return false;
        }
    }
    return true;
}

void CopierEnsemble(Ensemble* Destination, const Ensemble* Source) {
    Destination->TailleCourante = 0;
    for (int I = 0; I < Source->TailleCourante; I++) {
        AjouterElement(Destination, Source->TableauElements[I]);
    }
}