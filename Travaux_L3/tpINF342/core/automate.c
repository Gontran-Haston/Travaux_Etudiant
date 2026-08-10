#include "automate.h"
#include <stdlib.h>
#include <string.h>

Automate* CreerAutomate(const char* AlphabetInitial) {
    Automate* NouveauAutomate = (Automate*)malloc(sizeof(Automate));
    if (!NouveauAutomate) return NULL;

    NouveauAutomate->NombreEtats = 0;
    NouveauAutomate->TableauEtats = NULL;
    NouveauAutomate->Alphabet = mon_strdup(AlphabetInitial);
    NouveauAutomate->TailleAlphabet = strlen(AlphabetInitial);
    return NouveauAutomate;
}

void DetruireAutomate(Automate* UnAutomate) {
    if (!UnAutomate) return;
    
    for (int I = 0; I < UnAutomate->NombreEtats; I++) {
        free(UnAutomate->TableauEtats[I].TableauTransitions);
    }
    free(UnAutomate->TableauEtats);
    free(UnAutomate->Alphabet);
    free(UnAutomate);
}

int AjouterEtat(Automate* UnAutomate, bool EstInitial, bool EstFinal) {
    UnAutomate->NombreEtats++;
    UnAutomate->TableauEtats = (Etat*)realloc(UnAutomate->TableauEtats, UnAutomate->NombreEtats * sizeof(Etat));
    
    int NouvelId = UnAutomate->NombreEtats - 1;
    Etat* NouvelEtat = &UnAutomate->TableauEtats[NouvelId];
    
    NouvelEtat->IdentifiantEtat = NouvelId;
    NouvelEtat->EstInitial = EstInitial;
    NouvelEtat->EstFinal = EstFinal;
    NouvelEtat->NombreTransitions = 0;
    NouvelEtat->CapaciteTransitions = 2;
    NouvelEtat->TableauTransitions = (Transition*)malloc(NouvelEtat->CapaciteTransitions * sizeof(Transition));
    
    return NouvelId;
}

void AjouterTransition(Automate* UnAutomate, int EtatSource, int EtatCible, char Symbole) {
    if (EtatSource >= UnAutomate->NombreEtats || EtatCible >= UnAutomate->NombreEtats) return;

    Etat* Source = &UnAutomate->TableauEtats[EtatSource];
    
    if (Source->NombreTransitions >= Source->CapaciteTransitions) {
        Source->CapaciteTransitions *= 2;
        Source->TableauTransitions = (Transition*)realloc(Source->TableauTransitions, Source->CapaciteTransitions * sizeof(Transition));
    }
    
    Source->TableauTransitions[Source->NombreTransitions].EtatCible = EtatCible;
    Source->TableauTransitions[Source->NombreTransitions].SymboleTransition = Symbole;
    Source->NombreTransitions++;
}

char *mon_strdup(const char *src) {
    char *dest = malloc(strlen(src) + 1); // +1 pour le caractère '\0' de fin
    if (dest != NULL) {
        strcpy(dest, src);
    }
    return dest;
}
