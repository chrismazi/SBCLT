import matplotlib.pyplot as plt
import seaborn as sns

# Use seaborn style for clean visuals
sns.set(style="whitegrid")

# Data
epochs = [1, 2, 3, 4, 5]
training_loss = [3.8, 3.2, 2.8, 2.4, 2.3]
validation_loss = [4.2, 3.5, 3.1, 2.7, 2.7]
test_loss = [4.1, 3.6, 3.2, 2.9, 2.8]  # Example test loss values

# Plot
plt.figure(figsize=(10, 6))
plt.plot(epochs, training_loss, marker='o', color='#1f77b4', linewidth=2.5, label='Training Loss')
plt.plot(epochs, validation_loss, marker='s', linestyle='--', color='#ff7f0e', linewidth=2.5, label='Validation Loss')
plt.plot(epochs, test_loss, marker='^', linestyle=':', color='#2ca02c', linewidth=2.5, label='Test Loss')

# Annotate values
for i in range(len(epochs)):
    plt.text(epochs[i], training_loss[i] + 0.08, f"{training_loss[i]:.1f}", ha='center', fontsize=9)
    plt.text(epochs[i], validation_loss[i] + 0.08, f"{validation_loss[i]:.1f}", ha='center', fontsize=9)
    plt.text(epochs[i], test_loss[i] + 0.08, f"{test_loss[i]:.1f}", ha='center', fontsize=9)

# Labels and title
plt.title('Training, Validation, and Test Loss Over Epochs', fontsize=16, fontweight='bold')
plt.xlabel('Epoch', fontsize=13)
plt.ylabel('Loss', fontsize=13)
plt.xticks(epochs, fontsize=11)
plt.yticks(fontsize=11)
plt.ylim(2.0, 4.5)

# Grid and legend
plt.grid(True, linestyle='--', alpha=0.6)
plt.legend(fontsize=12)

# Save and show
plt.tight_layout()
plt.savefig("loss_over_epochs_with_test.pdf", dpi=300)
plt.show()
