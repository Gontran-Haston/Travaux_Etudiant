#include <stdio.h>
#define AND &&

int not_classique(int bit){

	if(bit != 0 AND bit != 1){
		printf("Erreur le bit doit etre 0 ou 1!!");
		return -1;
	}
	return !bit;
}

int main(){
	int entrees[] = {0,1};
	for(int i=0; i < 2; i++){
		int entree = entrees[i];
		int sortie = not_classique(entree);
		printf("\nEntree:%d -> NOT-> Sortie:%d\n", entree, sortie);
	}
	return 0;
}
