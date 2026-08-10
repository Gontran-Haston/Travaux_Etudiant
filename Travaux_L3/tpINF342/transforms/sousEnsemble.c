#include "sousEnsemble.h"
#include "../transforms/fermeture.h"
#include "../core/ensemble.h"
#include <stdlib.h>

Automate* determiniserAutomate(const Automate* AutomateAfn) {
    Automate* AutomateAfd = CreerAutomate(AutomateAfn->Alphabet);
    
    Ensemble** TableauMacroEtats = (Ensemble**)malloc(100 * sizeof(Ensemble*));
    bool* EtatsMarques = (bool*)malloc(100 * sizeof(bool));
    int NombreMacroEtats = 0;
    
    Ensemble* InitiauxAfn = CreerEnsemble(AutomateAfn->NombreEtats);
    for (int I = 0; I < AutomateAfn->NombreEtats; I++) {
        if (AutomateAfn->TableauEtats[I].EstInitial) AjouterElement(InitiauxAfn, I);
    }
    
    Ensemble* FermetureInitiale = CalculerEpsilonFermeture(AutomateAfn, InitiauxAfn);
    DetruireEnsemble(InitiauxAfn);
    
    bool ContientFinal = false;
    for (int I = 0; I < FermetureInitiale->TailleCourante; I++) {
        if (AutomateAfn->TableauEtats[FermetureInitiale->TableauElements[I]].EstFinal) ContientFinal = true;
    }
    
    AjouterEtat(AutomateAfd, true, ContientFinal);
    TableauMacroEtats[NombreMacroEtats] = FermetureInitiale;
    EtatsMarques[NombreMacroEtats] = false;
    NombreMacroEtats++;
    
    int IndiceCourant = 0;
    while (IndiceCourant < NombreMacroEtats) {
        EtatsMarques[IndiceCourant] = true;
        Ensemble* MacroEtatT = TableauMacroEtats[IndiceCourant];
        
        for (int S = 0; S < AutomateAfd->TailleAlphabet; S++) {
            char SymboleCible = AutomateAfd->Alphabet[S];
            Ensemble* Atteignables = CreerEnsemble(AutomateAfn->NombreEtats);
            
            for (int E = 0; E < MacroEtatT->TailleCourante; E++) {
                Etat EtatAfn = AutomateAfn->TableauEtats[MacroEtatT->TableauElements[E]];
                for (int T = 0; T < EtatAfn.NombreTransitions; T++) {
                    if (EtatAfn.TableauTransitions[T].SymboleTransition == SymboleCible) {
                        AjouterElement(Atteignables, EtatAfn.TableauTransitions[T].EtatCible);
                    }
                }
            }
            
            if (Atteignables->TailleCourante > 0) {
                Ensemble* MacroEtatU = CalculerEpsilonFermeture(AutomateAfn, Atteignables);
                DetruireEnsemble(Atteignables);
                
                int IdCible = -1;
                for (int M = 0; M < NombreMacroEtats; M++) {
                    if (EnsemblesSontEgaux(TableauMacroEtats[M], MacroEtatU)) {
                        IdCible = M;
                        break;
                    }
                }
                
                if (IdCible == -1) {
                    bool UEstFinal = false;
                    for (int F = 0; F < MacroEtatU->TailleCourante; F++) {
                        if (AutomateAfn->TableauEtats[MacroEtatU->TableauElements[F]].EstFinal) UEstFinal = true;
                    }
                    IdCible = AjouterEtat(AutomateAfd, false, UEstFinal);
                    TableauMacroEtats[NombreMacroEtats] = MacroEtatU;
                    EtatsMarques[NombreMacroEtats] = false;
                    NombreMacroEtats++;
                } else {
                    DetruireEnsemble(MacroEtatU);
                }
                AjouterTransition(AutomateAfd, IndiceCourant, IdCible, SymboleCible);
            } else {
                DetruireEnsemble(Atteignables);
            }
        }
        IndiceCourant++;
    }
    
    for (int I = 0; I < NombreMacroEtats; I++) DetruireEnsemble(TableauMacroEtats[I]);
    free(TableauMacroEtats);
    free(EtatsMarques);
    
    return AutomateAfd;
}