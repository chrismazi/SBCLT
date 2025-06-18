import numpy as np
import pandas as pd
import seaborn as sns
import matplotlib.pyplot as plt

# Step 1: Simulate example data (replace with real values if you have them)
np.random.seed(42)
sentence_lengths = np.random.randint(5, 40, 100)  # Lengths from 5 to 40 tokens
uncertainty_stddevs = 0.02 + 0.005 * sentence_lengths + np.random.normal(0, 0.01, 100)

# Step 2: Bucket the sentence lengths
buckets = pd.cut(
    sentence_lengths,
    bins=[0, 10, 15, 20, 25, 30, 35, 40],
    labels=['0–10', '11–15', '16–20', '21–25', '26–30', '31–35', '36–40']
)

# Step 3: Create a DataFrame
df = pd.DataFrame({'Length Group': buckets, 'Uncertainty': uncertainty_stddevs})

# Step 4: Professional Box Plot
sns.set(style="whitegrid", context='notebook')
plt.figure(figsize=(10, 6))
sns.boxplot(
    x='Length Group',
    y='Uncertainty',
    data=df,
    palette='Spectral',
    width=0.6,
    showfliers=False,
    linewidth=1.5
)

# Step 5: Plot settings
plt.title('Prediction Uncertainty Across Sentence Length Buckets', fontsize=16, fontweight='bold')
plt.xlabel('Sentence Length Group (tokens)', fontsize=13)
plt.ylabel('BLEU Score Standard Deviation (Uncertainty)', fontsize=13)
plt.xticks(fontsize=11)
plt.yticks(fontsize=11)
plt.grid(True, axis='y', linestyle='--', alpha=0.6)
plt.tight_layout()
plt.savefig("uncertainty_boxplot_professional.pdf", dpi=300)
plt.show()
