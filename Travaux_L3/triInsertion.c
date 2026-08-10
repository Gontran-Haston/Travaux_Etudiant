//#include "./tri/tri.h"

#include <stdio.h>
#include <stdlib.h>
#include <time.h>

#define AND &&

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

void triInsertion(short tab[], short *n, short *compt){
  short j=0, temp, chrono = *compt;
  for(short i=0; i< *n; i++){
    j = i;
    while(tab[j] < tab[j-1] AND j>0){
      temp = tab[j];
      tab[j] = tab[j-1];
      tab[j-1] = temp;
      chrono++;
      j--;
    }

    chrono++;
  }
  *compt = chrono;  
}

int main(){
  
    short tab[100], n, compt;
    __clock_t before, after;

    printf("\nEntrer le nombre d'elements que doit prendre votre tableau: "); scanf("%hd", &n);
    addElement(n, tab);
    display(tab, n);
    compt =0;

    before = clock();
    triInsertion(tab, &n, &compt);
    after = clock();

    double time = (double)((after-before)/30);
    printf("\nVotre tableau a pris %hd iterations pour etre trie en %.10f secondes par ordre croissant et le voici: \n", compt, time);
    display(tab, n);
    return 0;
  
}
