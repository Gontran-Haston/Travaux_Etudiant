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

void triShell(short tab[], short *n, short *compt){
  //Meilleur des cas: nlogn
  //Pire des cas: n^2, nlog^2n
  int gap = *n/2;
  short temp = 0, j =0, chrono = *compt;
  while(gap > 0){
  
    for(short i=gap; i<*n; i++){
      temp = tab[i];
      j = i;
      
      while(j >=gap AND tab[j-gap] > temp){
        tab[j] = tab[j-gap];
        j = j - gap;
        chrono++;
      }
      
      tab[j] = temp;
      chrono++;
    }
    gap = gap/2;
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
    triShell(tab, &n, &compt);
    after = clock();

    double time = (double)((after-before)/30);
    printf("\nVotre tableau a pris %hd iterations pour etre trie en %.10f secondes par ordre croissant et le voici: \n", compt, time);
    display(tab, n);
    return 0;
  
}
