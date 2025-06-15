import torch
from model.char_encoder import CharEncoder

# Sample parameters
batch_size = 2
seq_len = 4
char_len = 10
char_vocab_size = 100   # size of your character vocab
char_emb_dim = 32       # character embedding size
subword_dim = 512       # same as subword embedding dim

# Create dummy subword embeddings
# Shape: (B, T, D)
subword_emb = torch.randn(batch_size, seq_len, subword_dim)

# Create dummy character IDs (integers from 1 to char_vocab_size-1)
# 0 will be used as padding
char_ids = torch.randint(1, char_vocab_size, (batch_size, seq_len, char_len))

# Create the CharEncoder
char_encoder = CharEncoder(
    char_vocab_size=char_vocab_size,
    char_emb_dim=char_emb_dim,
    out_dim=subword_dim,       # same as subword_dim
    max_char_len=char_len
)

# Forward pass
output = char_encoder(subword_emb, char_ids)

print("✅ Output shape:", output.shape)  # Should be (B, T, D)
