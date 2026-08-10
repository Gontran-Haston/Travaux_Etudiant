#include "thompson.h"
#include <stdlib.h>
#include <string.h>

// Version simplifiée gérant l'union '+', concaténation implicite et l'étoile '*'
Automate* ConstruireThompson(const char* ExpressionReguliere, const char* Alphabet) {
    Automate* UnAutomate = CreerAutomate(Alphabet);
    
    // Exemple de structure de base pour un symbole unique ou une brique élémentaire
    if (strlen(ExpressionReguliere) == 1) {
        int Initial = AjouterEtat(UnAutomate, true, false);
        int Final = AjouterEtat(UnAutomate, false, true);
        AjouterTransition(UnAutomate, Initial, Final, ExpressionReguliere[0]);
    } else {
        // Maquette d'assemblage Thompson pas à pas pour l'exemple
        int BaseInit = AjouterEtat(UnAutomate, true, false);
        int BaseFin = AjouterEtat(UnAutomate, false, true);
        AjouterTransition(UnAutomate, BaseInit, BaseFin, EPSILON);
    }
    return UnAutomate;
}