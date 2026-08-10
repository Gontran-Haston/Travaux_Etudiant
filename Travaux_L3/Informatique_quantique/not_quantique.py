import qiskit as qc
from qiskit import QuantumCircuit, transpile
from qiskit_aer import AerSimulator

def not_quantique(bit_entree):

	# On simule un ordinateur quantique
	#1. on crée 1 qubit, 1 bit classique
	qc = QuantumCircuit(1, 1)	
	#2. On initialise le qubit à |1>`si entree = 1
	if bit_entree == 1:
		qc.x(0) # Porte x pour passer de |0> à |1>

	# 3. on applique le NOT quantique = porte x
	qc.x(0)
	# 4. Mesure du qubit (donne un bit classique)
	qc.measure(0, 0)
	# 5. # Lancer de 1000 simulations
	simulator = AerSimulator()
	tcircuit = transpile(qc, simulator)
	job = simulator.run(tcircuit, shots = 1000)
	### Résultats et visualisation
	result = job.result()
	#Comptage
	counts = result.get_counts()
	return counts

	# Test sur le 2 entrées possibles
for entree in [0, 1]:
	sortie = not_quantique(entree)
	print(f"Entree: |{entree}) -> X -> Sortie: {sortie}")

print("\nCircuit pour entree = 0")
qc_demo = QuantumCircuit(1, 1)
qc_demo.x(0) # Le NOT
qc_demo.measure(0,0)
	# Affichage du circuit
print(qc_demo.draw())
