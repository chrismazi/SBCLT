import matplotlib.pyplot as plt
import seaborn as sns

# Use seaborn style for better visuals
sns.set(style="whitegrid")

# Data
epochs = [1, 2, 3, 4, 5]
training_loss = [3.8, 3.2, 2.8, 2.4, 2.3]
validation_loss = [4.2, 3.5, 3.1, 2.7, 2.7]

# Plot
plt.figure(figsize=(10, 6))
plt.plot(epochs, training_loss, marker='o', color='#1f77b4', linewidth=2.5, label='Training Loss')
plt.plot(epochs, validation_loss, marker='s', color='#ff7f0e', linestyle='--', linewidth=2.5, label='Validation Loss')

# Annotations
for i, (tr, val) in enumerate(zip(training_loss, validation_loss)):
    plt.text(epochs[i], tr + 0.08, f"{tr:.1f}", ha='center', fontsize=10)
    plt.text(epochs[i], val + 0.08, f"{val:.1f}", ha='center', fontsize=10)

# Title and labels
plt.title('Training and Validation Loss Over Epochs', fontsize=16, fontweight='bold')
plt.xlabel('Epoch', fontsize=13)
plt.ylabel('Loss', fontsize=13)
plt.xticks(epochs, fontsize=11)
plt.yticks(fontsize=11)
plt.ylim(2.0, 4.5)

# Grid and legend
plt.grid(True, linestyle='--', alpha=0.6)
plt.legend(fontsize=12)

# Final layout
plt.tight_layout()
plt.savefig("loss_over_epochs_professional.png", dpi=300)
plt.show()
