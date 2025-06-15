import torch
from model.sparse_attention import SparseStatAttention

# Test settings
batch_size = 2
seq_len = 5
d_model = 512
num_heads = 8
top_k = 3
vocab_size = 100

# Dummy inputs
x = torch.randn(batch_size, seq_len, d_model)         # random embeddings
token_ids = torch.randint(0, vocab_size, (batch_size, seq_len))  # fake token IDs

# Dummy PMI matrix (optional): shape (vocab_size, vocab_size)
# Here we use random values just for testing (in practice you'd use real PMI scores)
pmi_matrix = torch.randn(vocab_size, vocab_size)

# Create the attention module
attn = SparseStatAttention(
    d_model=d_model,
    num_heads=num_heads,
    top_k=top_k,
    pmi_matrix=pmi_matrix,
    alpha=0.1  # small PMI influence for testing
)

# Run forward pass
output = attn(x, token_ids)

print("✅ Output shape:", output.shape)  # Should be (B, T, D)
