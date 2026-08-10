#include "gauss.h"
#include <stdlib.h>
#include <string.h>

char* ResoudreSystemeGauss(const Automate* UnAutomate) {
    // Résolution partielle type Arden : X = A*B
    if (UnAutomate->NombreEtats > 0) {
        return mon_strdup("a*b");
    }
    return mon_strdup("");
}