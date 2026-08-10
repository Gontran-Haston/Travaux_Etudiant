#ifndef RECONNAISSANCE_H
#define RECONNAISSANCE_H

#include "../core/automate.h"

// (Algorithme 1) Reconnaissance d'un mot par un AFD
bool ReconnaitreMot(const Automate* AutomateAfd, const char* MotATester);

#endif // RECONNAISSANCE_H