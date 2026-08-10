#include "reconnaissance.h"

bool ReconnaitreMot(const Automate* AutomateAfd, const char* MotATester) {
    // Étape 1 : Trouver l'état initial de l'AFD
    int IdEtatCourant = -1;
    for (int I = 0; I < AutomateAfd->NombreEtats; I++) {
        if (AutomateAfd->TableauEtats[I].EstInitial) {
            IdEtatCourant = I;
            break;
        }
    }
    
    if (IdEtatCourant == -1) return false; // Pas d'état de départ configuré
    
    // Étape 2 : Parcourir chaque symbole du mot cible
    int IndiceLettre = 0;
    while (MotATester[IndiceLettre] != '\0') {
        char SymboleLu = MotATester[IndiceLettre];
        Etat EtatCourant = AutomateAfd->TableauEtats[IdEtatCourant];
        bool TransitionTrouvee = false;
        
        // Appliquer la fonction de transition delta(q, u_i)
        for (int J = 0; J < EtatCourant.NombreTransitions; J++) {
            if (EtatCourant.TableauTransitions[J].SymboleTransition == SymboleLu) {
                IdEtatCourant = EtatCourant.TableauTransitions[J].EtatCible;
                TransitionTrouvee = true;
                break;
            }
        }
        
        // Si aucune transition n'est prévue pour ce symbole, le mot est rejeté
        if (!TransitionTrouvee) {
            return false;
        }
        IndiceLettre++;
    }
    
    // Étape 3 : Vérifier si l'état d'arrivée est final
    return AutomateAfd->TableauEtats[IdEtatCourant].EstFinal;
}