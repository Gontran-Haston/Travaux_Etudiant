#ifndef SUBSET_H
#define SUBSET_H

#include "../core/automate.h"

// (Algorithme 2) Construction des sous-ensembles (AFN -> AFD)
Automate* determiniserAutomate(const Automate* AutomateAfn);

#endif