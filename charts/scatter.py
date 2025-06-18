import matplotlib.pyplot as plt
import seaborn as sns
import numpy as np

# Set seaborn style for clean visuals
sns.set(style="whitegrid")

# Simulated example data (replace with your actual values)
np.random.seed(42)
sentence_lengths = np.random.randint(5, 40, 100)  # sentence lengths from 5 to 40 tokens
uncertainty_stddevs = 0.02 + 0.005 * sentence_lengths + np.random.normal(0, 0.01, 100)  # BLEU stddev

# Plot
plt.figure(figsize=(10, 6))
plt.scatter(sentence_lengths, uncertainty_stddevs, alpha=0.75, s=60, edgecolor='black',
            linewidth=0.5, color='indianred', label='Sentence Samples')

# Optional: Trend line (linear regression)
z = np.polyfit(sentence_lengths, uncertainty_stddevs, 1)
p = np.poly1d(z)
plt.plot(np.sort(sentence_lengths), p(np.sort(sentence_lengths)),
         color='darkred', linestyle='--', linewidth=2, label='Trend Line')

# Titles and labels
plt.title('Prediction Uncertainty vs. Sentence Length', fontsize=16, fontweight='bold')
plt.xlabel('Sentence Length (tokens)', fontsize=13)
plt.ylabel('BLEU StdDev (Uncertainty)', fontsize=13)
plt.xticks(fontsize=11)
plt.yticks(fontsize=11)

# Grid and legend
plt.grid(True, linestyle='--', alpha=0.6)
plt.legend(fontsize=11, loc='upper left')

# Layout and save
plt.tight_layout()
plt.savefig("uncertainty_vs_length_scatter_professional.png", dpi=300)
plt.show()
