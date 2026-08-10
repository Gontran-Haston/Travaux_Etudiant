#ifndef DECIDABLE_H
#define DECIDABLE_H

#include "../core/automate.h"

// (Algorithme 8) Algorithmes de Décidabilité
bool TesterLangageVide(const Automate* UnAutomate);
bool TesterLangageInfini(const Automate* UnAutomate);
bool TesterEquivalence(const Automate* AutomateA, const Automate* AutomateB);

#endif