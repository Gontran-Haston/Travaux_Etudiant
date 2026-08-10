#ifndef DETERMINISATION_H
#define DETERMINISATION_H

#include "../core/automate.h"

// (Algorithme 2) Construction des sous-ensembles (AFN -> AFD)
Automate* DeterminiserAutomate(const Automate* AutomateNonDetermine);

#endif // DETERMINISATION_H