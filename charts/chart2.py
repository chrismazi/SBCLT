import matplotlib.pyplot as plt

# Define epochs and corresponding BLEU scores
epochs = [1, 2, 3, 4, 5]
bleu_scores = [0.02, 0.06, 0.09, 0.11, 0.12]  # Example scores, replace with real ones

# Create the line plot
plt.figure(figsize=(8, 5))
plt.plot(epochs, bleu_scores, marker='o', linestyle='-', color='blue', linewidth=2)

# Add labels and title
plt.xlabel("Epoch")
plt.ylabel("BLEU Score")
plt.title("BLEU Score by Epoch")
plt.grid(True)

# Save and show
plt.savefig("bleu_per_epoch.png", dpi=300)
plt.show()
