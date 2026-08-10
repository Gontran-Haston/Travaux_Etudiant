#include "determinisation.h"
#include "fermeture.h"
#include "../core/ensemble.h"
#include <stdlib.h>

Automate* DeterminiserAutomate(const Automate* AutomateNonDetermine) {
    Automate* AutomateDetermine = CreerAutomate(AutomateNonDetermine->Alphabet);
    
    // Liste pour stocker la correspondance des macro-états (Tableau d'Ensembles)
    Ensemble** TableauMacroEtats = (Ensemble**)malloc(100 * sizeof(Ensemble*));
    bool* EtatsMarques = (bool*)malloc(100 * sizeof(bool));
    int NombreMacroEtats = 0;
    
    // 1. Trouver les états initiaux de l'AFN
    Ensemble* InitiauxAfn = CreerEnsemble(AutomateNonDetermine->NombreEtats);
    for (int I = 0; I < AutomateNonDetermine->NombreEtats; I++) {
        if (AutomateNonDetermine->TableauEtats[I].EstInitial) {
            AjouterElement(InitiauxAfn, I);
        }
    }
    
    // Calcul de la epsilon-fermeture initiale
    Ensemble* FermetureInitiale = CalculerEpsilonFermeture(AutomateNonDetermine, InitiauxAfn);
    DetruireEnsemble(InitiauxAfn);
    
    // Déterminer si le premier macro-état contient un état final
    bool ContientFinal = false;
    for (int I = 0; I < FermetureInitiale->TailleCourante; I++) {
        if (AutomateNonDetermine->TableauEtats[FermetureInitiale->TableauElements[I]].EstFinal) {
            ContientFinal = true;
        }
    }
    
    // Ajouter le premier état à l'AFD
    AjouterEtat(AutomateDetermine, true, ContientFinal);
    TableauMacroEtats[NombreMacroEtats] = FermetureInitiale;
    EtatsMarques[NombreMacroEtats] = false;
    NombreMacroEtats++;
    
    // 2. Boucle principale de déterminisation
    int IndiceCourant = 0;
    while (IndiceCourant < NombreMacroEtats) {
        // Choisir un état non marqué T
        EtatsMarques[IndiceCourant] = true;
        Ensemble* MacroEtatT = TableauMacroEtats[IndiceCourant];
        
        // Pour chaque symbole de l'alphabet
        for (int S = 0; S < AutomateDetermine->TailleAlphabet; S++) {
            char SymboleCible = AutomateDetermine->Alphabet[S];
            Ensemble* Atteignables = CreerEnsemble(AutomateNonDetermine->NombreEtats);
            
            // Calculer l'ensemble des états atteignables depuis T pour ce symbole
            for (int E = 0; E < MacroEtatT->TailleCourante; E++) {
                Etat EtatAfn = AutomateNonDetermine->TableauEtats[MacroEtatT->TableauElements[E]];
                for (int T = 0; T < EtatAfn.NombreTransitions; T++) {
                    if (EtatAfn.TableauTransitions[T].SymboleTransition == SymboleCible) {
                        AjouterElement(Atteignables, EtatAfn.TableauTransitions[T].EtatCible);
                    }
                }
            }
            
            if (Atteignables->TailleCourante > 0) {
                // Prendre la epsilon-fermeture U
                Ensemble* MacroEtatU = CalculerEpsilonFermeture(AutomateNonDetermine, Atteignables);
                DetruireEnsemble(Atteignables);
                
                // Vérifier si U existe déjà dans notre liste de macro-états
                int IdEtatAfdCible = -1;
                for (int M = 0; M < NombreMacroEtats; M++) {
                    if (EnsemblesSontEgaux(TableauMacroEtats[M], MacroEtatU)) {
                        IdEtatAfdCible = M;
                        break;
                    }
                }
                
                // Si U n'existe pas, on l'ajoute à l'AFD
                if (IdEtatAfdCible == -1) {
                    bool UEstFinal = false;
                    for (int F = 0; F < MacroEtatU->TailleCourante; F++) {
                        if (AutomateNonDetermine->TableauEtats[MacroEtatU->TableauElements[F]].EstFinal) {
                            UEstFinal = true;
                        }
                    }
                    IdEtatAfdCible = AjouterEtat(AutomateDetermine, false, UEstFinal);
                    TableauMacroEtats[NombreMacroEtats] = MacroEtatU;
                    EtatsMarques[NombreMacroEtats] = false;
                    NombreMacroEtats++;
                } else {
                    DetruireEnsemble(MacroEtatU); // Déjà existant, on libère la copie inutile
                }
                
                // Créer la transition dans l'AFD
                AjouterTransition(AutomateDetermine, IndiceCourant, IdEtatAfdCible, SymboleCible);
            } else {
                DetruireEnsemble(Atteignables);
            }
        }
        IndiceCourant++;
    }
    
    // Nettoyage de la table temporaire
    for (int I = 0; I < NombreMacroEtats; I++) {
        DetruireEnsemble(TableauMacroEtats[I]);
    }
    free(TableauMacroEtats);
    free(EtatsMarques);
    
    return AutomateDetermine;
}