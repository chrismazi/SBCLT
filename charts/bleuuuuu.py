import matplotlib.pyplot as plt
import seaborn as sns

# Use seaborn style for better aesthetics
sns.set(style="whitegrid")

# Data
models = ['Dense Transformer', 'mBERT', 'Char-Level Transformer', 'SBCLT']
bleu_scores = [18.3, 22.7, 20.1, 25.4]
std_devs = [1.2, 1.1, 1.0, 1.0]
colors = ['#7f7f7f', '#ff7f0e', '#9467bd', '#1f77b4']  # Custom modern colors

# Plot
plt.figure(figsize=(9, 6))
bars = plt.bar(models, bleu_scores, yerr=std_devs, capsize=6, color=colors, edgecolor='black', linewidth=1)

# Title and labels with better font settings
plt.title('BLEU Score Comparison Across Models', fontsize=16, fontweight='bold')
plt.ylabel('BLEU Score', fontsize=13)
plt.xticks(fontsize=11)
plt.yticks(fontsize=11)
plt.ylim(0, 30)

# Add value labels on top of each bar
for i, (score, std) in enumerate(zip(bleu_scores, std_devs)):
    plt.text(i, score + 1, f"{score:.1f}", ha='center', fontsize=12, fontweight='semibold')

# Add horizontal grid lines
plt.grid(axis='y', linestyle='--', alpha=0.6)

# Tight layout and save
plt.tight_layout()
plt.savefig("bleu_score_comparison_improved.png", dpi=300)
plt.show()
