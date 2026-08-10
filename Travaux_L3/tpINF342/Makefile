# Règle par défaut qui lance la création de l'exécutable
all: automate

# Lien de tous les fichiers objets pour créer l'exécutable final
automate: core/automate.o core/ensemble.o execution/reconnaissance.o execution/gauss.o execution/decidable.o transforms/determinisation.o transforms/fermeture.o transforms/sousEnsemble.o transforms/thompson.o transforms/brzozwski.o main.o
	gcc -Wall -Wextra -std=c99 -g -o automate core/automate.o core/ensemble.o execution/reconnaissance.o execution/gauss.o execution/decidable.o transforms/determinisation.o transforms/fermeture.o transforms/sousEnsemble.o transforms/thompson.o transforms/brzozwski.o main.o

# Compilation de chaque fichier .c en fichier objet .o
core/automate.o: core/automate.c
	gcc -Wall -Wextra -std=c99 -g -c core/automate.c -o core/automate.o

core/ensemble.o: core/ensemble.c
	gcc -Wall -Wextra -std=c99 -g -c core/ensemble.c -o core/ensemble.o

execution/reconnaissance.o: execution/reconnaissance.c
	gcc -Wall -Wextra -std=c99 -g -c execution/reconnaissance.c -o execution/reconnaissance.o

execution/gauss.o: execution/gauss.c
	gcc -Wall -Wextra -std=c99 -g -c execution/gauss.c -o execution/gauss.o

execution/decidable.o: execution/decidable.c
	gcc -Wall -Wextra -std=c99 -g -c execution/decidable.c -o execution/decidable.o

transforms/determinisation.o: transforms/determinisation.c
	gcc -Wall -Wextra -std=c99 -g -c transforms/determinisation.c -o transforms/determinisation.o

transforms/fermeture.o: transforms/fermeture.c
	gcc -Wall -Wextra -std=c99 -g -c transforms/fermeture.c -o transforms/fermeture.o

transforms/sousEnsemble.o: transforms/sousEnsemble.c
	gcc -Wall -Wextra -std=c99 -g -c transforms/sousEnsemble.c -o transforms/sousEnsemble.o

transforms/thompson.o: transforms/thompson.c
	gcc -Wall -Wextra -std=c99 -g -c transforms/thompson.c -o transforms/thompson.o

transforms/brzozwski.o: transforms/brzozwski.c
	gcc -Wall -Wextra -std=c99 -g -c transforms/brzozwski.c -o transforms/brzozwski.o

main.o: main.c
	gcc -Wall -Wextra -std=c99 -g -c main.c -o main.o

# Nettoyage des fichiers temporaires et de l'exécutable
clean:
	rm -f core/automate.o core/ensemble.o execution/reconnaissance.o execution/gauss.o execution/decidable.o transforms/determinisation.o transforms/fermeture.o transforms/sousEnsemble.o transforms/thompson.o transforms/brzozwski.o main.o

clean-automate:
	rm -f automate
