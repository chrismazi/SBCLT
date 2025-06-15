import os
import torch
import torch.nn as nn
from torch.utils.data import Dataset, DataLoader
from tqdm import tqdm
from model.sbclt_seq2seq import SBCLTEncoderDecoder
from utils import load_vocab

# -----------------------
# DATASET CLASS
# -----------------------
class TranslationDataset(Dataset):
    def __init__(self, src_file, tgt_file, vocab, char_vocab, max_char_len=12):
        self.src_lines = open(src_file, encoding="utf-8").read().splitlines()
        self.tgt_lines = open(tgt_file, encoding="utf-8").read().splitlines()
        self.vocab = vocab
        self.char_vocab = char_vocab
        self.max_char_len = max_char_len

    def __len__(self):
        return len(self.src_lines)

    def __getitem__(self, idx):
        src_tokens = self.src_lines[idx].split()
        tgt_tokens = self.tgt_lines[idx].split()

        src_ids = [self.vocab.get(tok, self.vocab["<unk>"]) for tok in src_tokens]
        tgt_ids = [self.vocab.get(tok, self.vocab["<unk>"]) for tok in tgt_tokens]

        src_chars = [[self.char_vocab.get(c, 0) for c in list(tok)[:self.max_char_len]] for tok in src_tokens]
        tgt_chars = [[self.char_vocab.get(c, 0) for c in list(tok)[:self.max_char_len]] for tok in tgt_tokens]

        for chars in src_chars: chars += [0] * (self.max_char_len - len(chars))
        for chars in tgt_chars: chars += [0] * (self.max_char_len - len(chars))

        return torch.tensor(src_ids), torch.tensor(src_chars), torch.tensor(tgt_ids), torch.tensor(tgt_chars)

# -----------------------
# COLLATE FUNCTION
# -----------------------
def collate_batch(batch):
    src_ids, src_chars, tgt_ids, tgt_chars = zip(*batch)
    max_src_len = max([x.size(0) for x in src_ids])
    max_tgt_len = max([x.size(0) for x in tgt_ids])
    
    def pad(seqs, max_len, pad_val=0):
        return torch.stack([torch.cat([s, torch.zeros(max_len - s.size(0), dtype=torch.long)]) for s in seqs])

    def pad_chars(char_tensors, max_len):
        padded = []
        for ct in char_tensors:
            pad_amt = max_len - ct.size(0)
            padded.append(torch.cat([ct, torch.zeros((pad_amt, ct.size(1)), dtype=torch.long)]))
        return torch.stack(padded)

    return (
        pad(src_ids, max_src_len),
        pad_chars(src_chars, max_src_len),
        pad(tgt_ids, max_tgt_len),
        pad_chars(tgt_chars, max_tgt_len)
    )

# -----------------------
# TRAIN FUNCTION
# -----------------------
def train_translation():
    device = torch.device("cuda" if torch.cuda.is_available() else "cpu")

    # Load vocabularies
    vocab = load_vocab("data/joint.vocab")
    char_vocab = {c: i+1 for i, c in enumerate("abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789.,?!-_:;'\"")}
    char_vocab["<unk>"] = 0

    # Load datasets
    train_data = TranslationDataset("data/tokenized/train.kin.sp", "data/tokenized/train.en.sp", vocab, char_vocab)
    valid_data = TranslationDataset("data/tokenized/valid.kin.sp", "data/tokenized/valid.en.sp", vocab, char_vocab)
    train_loader = DataLoader(train_data, batch_size=16, shuffle=True, collate_fn=collate_batch)
    valid_loader = DataLoader(valid_data, batch_size=16, shuffle=False, collate_fn=collate_batch)

    # Initialize model
    model = SBCLTEncoderDecoder(
        vocab_size=len(vocab),
        char_vocab_size=len(char_vocab),
        max_char_len=12
    ).to(device)

    optimizer = torch.optim.Adam(model.parameters(), lr=5e-4)
    criterion = nn.CrossEntropyLoss(ignore_index=0)

    # Training loop
    for epoch in range(1, 6):
        model.train()
        total_loss = 0

        for src_ids, src_chars, tgt_ids, tgt_chars in tqdm(train_loader, desc=f"Epoch {epoch}"):
            src_ids, src_chars = src_ids.to(device), src_chars.to(device)
            tgt_ids, tgt_chars = tgt_ids.to(device), tgt_chars.to(device)

            # Shift decoder input/output
            decoder_input = tgt_ids[:, :-1]
            decoder_target = tgt_ids[:, 1:]
            decoder_input_chars = tgt_chars[:, :-1, :]

            logits = model(src_ids, src_chars, decoder_input, decoder_input_chars)
            B, T, V = logits.shape
            loss = criterion(logits.view(B*T, V), decoder_target.reshape(-1))

            optimizer.zero_grad()
            loss.backward()
            optimizer.step()

            total_loss += loss.item()

        avg_loss = total_loss / len(train_loader)
        print(f"Epoch {epoch}: Translation Loss = {avg_loss:.4f}")
        torch.save(model.state_dict(), f"translation_checkpoint_epoch{epoch}.pt")

if __name__ == "__main__":
    train_translation()
