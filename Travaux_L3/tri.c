#include "./tri/tri.h"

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