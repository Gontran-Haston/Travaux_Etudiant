#ifndef FERMETURE_H
#define FERMETURE_H

#include "../core/automate.h"
#include "../core/ensemble.h"

// (Algorithme 3) Calcul de la Epsilon-Fermeture
Ensemble* CalculerEpsilonFermeture(const Automate* UnAutomate, const Ensemble* EnsembleDepart);

#endif // FERMETURE_H