import torch
from model.sbclt import SBCLT
from utils import load_vocab, decode_ids
import random

# Load model checkpoint
checkpoint = "checkpoint_epoch5.pt"
vocab_file = "data/joint.vocab"
vocab = load_vocab(vocab_file)
inv_vocab = {v: k for k, v in vocab.items()}

# Dummy char vocab (same as in training)
char_vocab = {c: i+1 for i, c in enumerate("abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789.,?!-_:;'\"")}
char_vocab["<unk>"] = 0
inv_char_vocab = {v: k for k, v in char_vocab.items()}

device = torch.device("cuda" if torch.cuda.is_available() else "cpu")

# Load model
model = SBCLT(
    vocab_size=len(vocab),
    char_vocab_size=len(char_vocab),
    max_char_len=12,
    d_model=512,
    num_heads=8,
    num_layers=4,
    top_k=32,
    pmi_matrix=None,
    alpha=0.0
)
model.load_state_dict(torch.load(checkpoint, map_location=device))
model.to(device)
model.eval()

# Start with a random token
start_token = random.choice(list(vocab.keys()))
print("▶️ Prompt:", start_token)

input_ids = [vocab.get(start_token, vocab["<unk>"])]
char_ids = [[char_vocab.get(c, 0) for c in list(start_token)[:12]] + [0]*(12 - len(start_token))]

for _ in range(20):
    token_tensor = torch.tensor(input_ids).unsqueeze(0).to(device)       # (1, T)
    char_tensor = torch.tensor([char_ids]).to(device)                   # (1, T, C)

    with torch.no_grad():
        logits = model(token_tensor, char_tensor)
        next_token_logits = logits[0, -1]  # last token
        probs = torch.softmax(next_token_logits, dim=-1)
        next_token = torch.multinomial(probs, num_samples=1).item()


    input_ids.append(next_token)
    char_str = inv_vocab.get(next_token, "<unk>")
    chars = [char_vocab.get(c, 0) for c in list(char_str)[:12]]
    padded = chars + [0]*(12 - len(chars))
    char_ids.append(padded)

# Decode final sequence
output_tokens = [inv_vocab.get(t, "<unk>") for t in input_ids]
print("📝 Generated:", " ".join(output_tokens))
