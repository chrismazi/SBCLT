import os
import torch
import torch.nn as nn
from torch.utils.data import Dataset, DataLoader
from tqdm import tqdm
import matplotlib.pyplot as plt

from model.sbclt import SBCLT

# -----------------------
# DATASET CLASS
# -----------------------
class TokenDataset(Dataset):
    def __init__(self, token_file, char_file, vocab, char_vocab, max_char_len=12):
        self.sentences = open(token_file, encoding="utf-8").read().splitlines()
        self.vocab = vocab
        self.char_vocab = char_vocab
        self.max_char_len = max_char_len

    def __len__(self):
        return len(self.sentences)

    def __getitem__(self, idx):
        tokens = self.sentences[idx].split()
        token_ids = [self.vocab.get(t, self.vocab["<unk>"]) for t in tokens]

        # Character IDs per token
        char_ids = []
        for token in tokens:
            chars = list(token)[:self.max_char_len]
            char_seq = [self.char_vocab.get(c, self.char_vocab["<unk>"]) for c in chars]
            padded = char_seq + [0] * (self.max_char_len - len(char_seq))
            char_ids.append(padded)

        token_tensor = torch.tensor(token_ids)
        char_tensor = torch.tensor(char_ids)  # (T, C)
        return token_tensor, char_tensor

# -----------------------
# HELPER: Collate Batch
# -----------------------
def collate_batch(batch):
    tokens, chars = zip(*batch)  # list of (T,), list of (T, C)
    max_len = max([t.size(0) for t in tokens])
    padded_tokens = []
    padded_chars = []

    for t, c in zip(tokens, chars):
        pad_len = max_len - t.size(0)
        padded_tokens.append(torch.cat([t, torch.zeros(pad_len, dtype=torch.long)]))
        padded_chars.append(torch.cat([c, torch.zeros((pad_len, c.size(1)), dtype=torch.long)]))

    return torch.stack(padded_tokens), torch.stack(padded_chars)  # (B, T), (B, T, C)

# -----------------------
# LOAD VOCABS
# -----------------------
def load_vocab(vocab_file):
    vocab = {}
    with open(vocab_file, encoding="utf-8") as f:
        for i, line in enumerate(f):
            tok = line.strip().split("\t")[0]
            vocab[tok] = i
    return vocab

# -----------------------
# VALIDATION EVALUATION
# -----------------------
def evaluate(model, dataloader, criterion, device):
    model.eval()
    total_loss = 0
    with torch.no_grad():
        for batch_tokens, batch_chars in dataloader:
            batch_tokens, batch_chars = batch_tokens.to(device), batch_chars.to(device)
            logits = model(batch_tokens, batch_chars)
            B, T, V = logits.shape
            loss = criterion(logits.view(B*T, V), batch_tokens.view(-1))
            total_loss += loss.item()
    return total_loss / len(dataloader)

# -----------------------
# TRAIN LOOP
# -----------------------
def train():
    device = torch.device("cuda" if torch.cuda.is_available() else "cpu")

    # Paths
    vocab_file = "data/joint.vocab"
    char_vocab = {c: i+1 for i, c in enumerate("abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789.,?!-_:;'\"")}
    char_vocab["<unk>"] = 0

    vocab = load_vocab(vocab_file)
    train_dataset = TokenDataset("data/tokenized/train.kin.sp", "data/tokenized/train.kin.sp", vocab, char_vocab)
    valid_dataset = TokenDataset("data/tokenized/valid.kin.sp", "data/tokenized/valid.kin.sp", vocab, char_vocab)

    train_loader = DataLoader(train_dataset, batch_size=16, shuffle=True, collate_fn=collate_batch)
    valid_loader = DataLoader(valid_dataset, batch_size=16, shuffle=False, collate_fn=collate_batch)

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
    ).to(device)

    optimizer = torch.optim.Adam(model.parameters(), lr=5e-4)
    criterion = nn.CrossEntropyLoss(ignore_index=0)

    train_losses = []
    val_losses = []

    num_epochs = 5
    for epoch in range(1, num_epochs + 1):
        model.train()
        total_loss = 0

        for batch_tokens, batch_chars in tqdm(train_loader, desc=f"Epoch {epoch}"):
            batch_tokens, batch_chars = batch_tokens.to(device), batch_chars.to(device)

            logits = model(batch_tokens, batch_chars)
            B, T, V = logits.shape
            loss = criterion(logits.view(B*T, V), batch_tokens.view(-1))

            optimizer.zero_grad()
            loss.backward()
            optimizer.step()

            total_loss += loss.item()

        train_loss = total_loss / len(train_loader)
        val_loss = evaluate(model, valid_loader, criterion, device)

        train_losses.append(train_loss)
        val_losses.append(val_loss)

        print(f"Epoch {epoch}: Train Loss = {train_loss:.4f} | Val Loss = {val_loss:.4f}")
        torch.save(model.state_dict(), f"checkpoint_epoch{epoch}.pt")

    # Plot loss curves
    plt.plot(train_losses, label="Training Loss")
    plt.plot(val_losses, label="Validation Loss")
    plt.xlabel("Epoch")
    plt.ylabel("Loss")
    plt.title("Training vs Validation Loss")
    plt.legend()
    plt.grid(True)
    plt.savefig("loss_plot.png")
    plt.show()

if __name__ == "__main__":
    train()