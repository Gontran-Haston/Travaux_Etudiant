#include "./tri/tri.h"

int main(){
    short tab[100], i, j, n, temp, compt;
    __clock_t before, after;

    printf("\nEntrer le nombre d'elements que doit prendre votre tableau: "); scanf("%hd", &n);
    addElement(n, tab);
    display(tab, n);
    compt =0;

    before = clock();
    for(i=0; i<n; i++){
        for(j=0; j<n-i-1; j++){
            if(tab[j] > tab[j+1]){
                temp = tab[j];
                tab[j] = tab[j+1];
                tab[j+1] = temp;
            }
            compt++;
        }
    }
    after = clock();
    double time = (double)((after-before)/30);
    printf("\nVotre tableau a pris %hd iterations pour etre trie en %f secondes par ordre croissant et le voici: ", compt, time);
    display(tab, n);
    return 0;
}