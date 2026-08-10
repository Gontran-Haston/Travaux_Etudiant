def not_classique(bit):
	#NOT classique en Python
	#Entree 0 ou 1
	#Sortie 1 ou 0
	if bit not in [0, 1]: #on s'assure que le bit est bien 0 ou 1
		print(f"Erreur: {bit} n'est pas un bit. Le bit doit être 0 ou 1")
		return None #on sort de la fonction si l'entrée est invalide
	return 1 - bit # si bit=0 alors 1-0=1, si bit=1 alors 1-1=0

def main():
	print("Test NOT classique en Python \n");
	#Test 1: bit par bit
	test_0 = not_classique(0) #appel de la fonction not_classique(); NOT(0) doit donner 1
	test_1 = not_classique(1) #appel de la fonction not_classique(); NOT(1) doit donner 0
	print(f"NOT(0) = {test_0}") #affichage du résultat du test unitaire sur 0
	print(f"NOT(1) = {test_1}") #affichage du résultat du test unitaire sur 1
	#Test 2: application sur une liste de bits
	entree = [0, 1, 0, 1] # Liste des bits d'entrée
	sortie = [] # Liste vide pour stocker les résultats
	for bit in entree: # on parcourt chaque bit
		sortie.append(not_classique(bit)) # et on applique la fonction NOT

	print(f"Entree : {entree}") # affichage de la liste d'entrée
	print(f"Sortie : {sortie}") # affichage de la liste de sortie
	
	#Garde la console ouverte dans VS
	input("\n Appuie sur Entrée pour fermer...")
	#Lance main() seulement si on execute le fichier directement
	if __name__== "__main__": # si le fichier est importé comme module il ne s'exécute pas
		main()
