import matplotlib.pyplot as plt
import seaborn as sns

# Use seaborn for cleaner styling
sns.set(style="whitegrid")

# Data
configs = ['Full SBCLT', 'No CharEncoder', 'No Sparse Attention', 'No PMI Bias', 'No Alignment']
bleu_scores_ablation = [25.4, 23.2, 22.0, 21.8, 24.1]
colors = ['#1f77b4'] + ['#d3d3d3'] * (len(configs) - 1)  # Highlight Full SBCLT in blue

# Plot
plt.figure(figsize=(10, 6))
bars = plt.bar(configs, bleu_scores_ablation, color=colors, edgecolor='black', linewidth=1)

# Horizontal line at Full SBCLT score
plt.axhline(25.4, color='#1f77b4', linestyle='--', linewidth=1.5, label='Full SBCLT (25.4)')

# Title and axis labels
plt.title('Ablation Study: Impact of SBCLT Components on BLEU Score', fontsize=16, fontweight='bold')
plt.ylabel('BLEU Score', fontsize=13)
plt.xticks(rotation=15, fontsize=11)
plt.yticks(fontsize=11)
plt.ylim(20, 27)

# Add value labels on top of bars
for i, score in enumerate(bleu_scores_ablation):
    plt.text(i, score + 0.4, f"{score:.1f}", ha='center', fontsize=11, fontweight='semibold')

# Gridlines, legend, and layout
plt.grid(axis='y', linestyle='--', alpha=0.6)
plt.legend(fontsize=11)
plt.tight_layout()

# Save and show
plt.savefig("ablation_study_bleu_improved.png", dpi=300)
plt.show()
