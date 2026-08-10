#include <stdio.h>
#include <stdlib.h>
#define AND &&

#define MAX_SIZE 30

typedef struct List{
    int value;
    struct List* next;
}__list_t;

__list_t *head = NULL;
int compteur = 0;

__list_t* createNode(int value) {
    __list_t* newNode = (__list_t*)malloc(sizeof(__list_t));
    if (!newNode) {
        perror("Erreur d'allocation memoire");
        exit(EXIT_FAILURE);
    }
    newNode->value = value;
    newNode->next = NULL;
    return newNode;
}

void addNode(__list_t** head, int value) {
    
    __list_t* newNode = createNode(value);
    if (*head == NULL) {
        *head = newNode;
        return; 
    }
    __list_t* temp = *head;
    while (temp->next != NULL) {
        temp = temp->next;
    }
    temp->next = newNode;
}

void displayList(__list_t* head) {
    __list_t* temp = head;
    while (temp != NULL) {
        printf("%d -> ", temp->value);
        temp = temp->next;
    }
    printf("NULL\n");
}

void free_list(__list_t* head) {
    __list_t* temp;
    while (head != NULL) {
        temp = head;
        head = head->next;
        free(temp);
    }
}

void triAuxiliaire(__list_t *head) {
    if (!head) return;
    int flag;
    __list_t *actuel, *preced = NULL;
    do {
        flag = 0;
        actuel = head;
        while (actuel->next != preced) {
            if (actuel->value > actuel->next->value) {
                int tmp = actuel->value;
                actuel->value = actuel->next->value;
                actuel->next->value = tmp;
                flag = 1;
            }
            actuel = actuel->next;
        }
        preced = actuel;
    } while (flag);
}

void triPaquet(int tab[], int n) {
    __list_t* paquets[MAX_SIZE] = {NULL};

    int min = tab[0], max = tab[0];
    for (int i = 1; i < n; i++) {
        compteur++;
        if (tab[i] < min) min = tab[i];
        if (tab[i] > max) max = tab[i];
    }

    float k = (float)(max - min + 1) / n;

    for (int i = 0; i < n; i++) {
        int index = (tab[i] - min) / k;
        if (index >= n) index = n - 1;
        addNode(&paquets[index], tab[i]);
        compteur++;
    }

    for (int i = 0; i < n; i++){
        triAuxiliaire(paquets[i]);
        compteur++;
    }

    head = NULL;
    for (int i = 0; i < n; i++) {
        __list_t *temp = paquets[i];
        while (temp != NULL) {
            addNode(&head, temp->value);
            temp = temp->next;
        }
        
        compteur++;
    }
}


void addElement(int n, int tab[]){
    for(int i=0; i<n; i++){
        printf("\nEnter la valeur de tab[%d]: ",i);
        scanf("%d", &tab[i]);
    }
}

void display(int tab[], int n){
    for(int i=0; i<n; i++){
        printf("\t%d", tab[i]);
    }
}

void permuter(int *a, int *b) {
    int tmp;
    tmp = *a;
    *a = *b;
    *b = tmp;
}

void triRapide(int tab[], int first, int last) {
    int pivot, i, j;
    if(first < last) {
        pivot = first;
        i = first;
        j = last;
        while (i < j) {
            compteur++;
            while(tab[i] <= tab[pivot] && i < last){
                i++;
                compteur++;
            }
            while(tab[j] > tab[pivot]){
                j--;
                compteur++;
            }
            if(i < j) {
                permuter(&tab[i], &tab[j]);
            }
        }
        permuter(&tab[pivot], &tab[j]);
        triRapide(tab, first, j - 1);
        triRapide(tab, j + 1, last);
    }
}

int main() {

    int n, tab[MAX_SIZE];

    printf("Entrer le nombre d'elements a trier <= 30: ");
    scanf("%d", &n);

    if(n > MAX_SIZE) {
        printf("Le nombre d'elements ne doit pas depasser %d\n", MAX_SIZE);
        return EXIT_FAILURE;
    }

    addElement(n, tab);

    triPaquet(tab, n);

    printf("Liste triee ayant pris %d iterations par le tri par paquets qui utilise le tri bulle comme tri auxiliare: ", compteur);
    displayList(head);
    free_list(head);
    
    compteur = 0;
    triRapide(tab, 0, n - 1);    
    printf("\n\nTableau trie ayant pris %d iterations par le tri rapide: \n", compteur);
    display(tab, n);

    printf("\n\nTableau original: ");
    display(tab, n);

    return 0;
}
