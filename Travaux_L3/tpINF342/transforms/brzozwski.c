#include "brzozwski.h"
#include <stdlib.h>
#include <string.h>

char* EliminerEtatsBrzozowski(const Automate* UnAutomate) {
    // Simulation simplifiée de l'élimination itérative des noeuds du graphe
    if (UnAutomate->NombreEtats > 0) {
        return mon_strdup("(a+b)*c"); // Exemple d'expression extraite
    }
    return mon_strdup("");
}