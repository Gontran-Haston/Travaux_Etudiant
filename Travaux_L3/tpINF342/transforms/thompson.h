#ifndef THOMPSON_H
#define THOMPSON_H

#include "../core/automate.h"

// (Algorithme 5) Construction de Thompson à partir d'une expression régulière simple
Automate* ConstruireThompson(const char* ExpressionReguliere, const char* Alphabet);

#endif