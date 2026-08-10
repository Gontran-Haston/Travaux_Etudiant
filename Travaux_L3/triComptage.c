//#include "./tri/tri.h"
#include <stdio.h>
#include <stdlib.h>
#include <time.h>

void addElement(short n, short tab[]){
    for(short i=0; i<n; i++){
        printf("\nEnter la valeur de tab[%hd]: ",i);
        scanf("%hd", &tab[i]);
    }
}

void display(short tab[], short n){
    for(short i=0; i<n; i++){
        printf("\t%hd", tab[i]);
    }
}

short trouverMax(short tableau[], short n) {
    short max = tableau[0];
    for (short i = 1; i < n; i++) {
        if (tableau[i] > max) {
            max = tableau[i];
        }
    }
    return max;
}

void triComptage(short tableau[], short n, short *compt) {

    short max = trouverMax(tableau, n);

    short* tableauComptage = (short*)malloc((max + 1) * sizeof(short));
    if (tableauComptage == NULL) {
        fprintf(stderr, "Erreur : impossible d'allouer de la mémoire pour le tableau comptage.\n");
        return; 
    }

    for (short i = 0; i <= max; i++) {
        tableauComptage[i] = 0;
        (*compt)++;
    }

    for (short i = 0; i < n; i++) {
        tableauComptage[tableau[i]]++;
        (*compt)++;
    }
    
    for (short i = 1; i <= max; i++) {
        tableauComptage[i] += tableauComptage[i - 1];
        (*compt)++;
    }

    short* tableauSortie = (short*)malloc(n * sizeof(short));
    if (tableauSortie == NULL) {
        fprintf(stderr, "Erreur : impossible d'allouer de la mémoire pour le tableau sortie.\n");
        free(tableauComptage);
        return;
    }

    for (short i = n-1; i >= 0; i--) {
        tableauSortie[tableauComptage[tableau[i]] - 1] = tableau[i];
        printf("\nL'element: \t %hd - %hd", tableauComptage[tableau[i] - 1], tableau[i]);
        tableauComptage[tableau[i]]--;
        (*compt)++;
    }
    
    for (short i = 0; i < n; i++) {
        tableau[i] = tableauSortie[i];
        (*compt)++;
    }
    free(tableauComptage);
    free(tableauSortie);
}

int main(){
    short tab[100], n, compt;
    __clock_t before, after;

    printf("\nEntrer le nombre d'elements que doit prendre votre tableau: "); scanf("%hd", &n);
    addElement(n, tab);
    display(tab, n);
    compt =0;

    before = clock();
    triComptage(tab, n, &compt);
    after = clock();

    double time = (double)((after-before)/30);
    printf("\nVotre tableau a pris %hd iterations pour etre trie en %.10f secondes par ordre croissant et le voici: \n", compt, time);
    display(tab, n);
    return 0;
}
