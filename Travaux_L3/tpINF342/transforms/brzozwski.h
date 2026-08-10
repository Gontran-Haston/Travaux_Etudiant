#ifndef BRZOZOWSKI_H
#define BRZOZOWSKI_H

#include "../core/automate.h"

// (Algorithme 6) Élimination des états pour obtenir une Expression Régulière
char* EliminerEtatsBrzozowski(const Automate* UnAutomate);

#endif