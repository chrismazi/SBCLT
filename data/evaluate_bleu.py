import torch
from torch.utils.data import DataLoader
from model.sbclt_seq2seq import SBCLTEncoderDecoder
from utils import load_vocab, decode_ids
import sentencepiece as spm
from nltk.translate.bleu_score import corpus_bleu, SmoothingFunction
from train_translation import TranslationDataset, collate_batch

# -------------------------
# CONFIG
# -------------------------
checkpoint_path = "translation_checkpoint_epoch5.pt"
sp_model_path = "data/joint.model"
vocab_path = "data/joint.vocab"
valid_src = "data/tokenized/valid.kin.sp"
valid_tgt = "data/tokenized/valid.en.sp"

# -------------------------
# INIT
# -------------------------
sp = spm.SentencePieceProcessor()
sp.load(sp_model_path)
vocab = load_vocab(vocab_path)
inv_vocab = {v: k for k, v in vocab.items()}
char_vocab = {c: i+1 for i, c in enumerate("abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789.,?!-_:;'\"")}
char_vocab["<unk>"] = 0

device = torch.device("cuda" if torch.cuda.is_available() else "cpu")

model = SBCLTEncoderDecoder(
    vocab_size=len(vocab),
    char_vocab_size=len(char_vocab),
    max_char_len=12
)
model.load_state_dict(torch.load(checkpoint_path, map_location=device))
model.to(device)
model.eval()

# -------------------------
# GREEDY DECODING FUNCTION
# -------------------------
def greedy_decode(model, src_ids, src_chars, max_len=50):
    B, T = src_ids.shape
    decoded = torch.zeros((B, max_len), dtype=torch.long).to(device)
    decoded_chars = torch.zeros((B, max_len, 12), dtype=torch.long).to(device)

    decoded[:, 0] = vocab.get("<s>", 2)  # use a safe default <s>
    for t in range(1, max_len):
        logits = model(src_ids, src_chars, decoded[:, :t], decoded_chars[:, :t, :])
        next_token = torch.argmax(logits[:, -1, :], dim=-1)
        decoded[:, t] = next_token

        # Update char representation
        for i in range(B):
            token_str = inv_vocab.get(next_token[i].item(), "<unk>")
            char_ids = [char_vocab.get(c, 0) for c in list(token_str)[:12]]
            char_ids += [0] * (12 - len(char_ids))
            decoded_chars[i, t] = torch.tensor(char_ids, device=device)

    return decoded

# -------------------------
# EVALUATE
# -------------------------
dataset = TranslationDataset(valid_src, valid_tgt, vocab, char_vocab)
dataloader = DataLoader(dataset, batch_size=8, collate_fn=collate_batch)

refs = []
hyps = []

for src_ids, src_chars, tgt_ids, tgt_chars in dataloader:
    src_ids, src_chars = src_ids.to(device), src_chars.to(device)
    pred_ids = greedy_decode(model, src_ids, src_chars, max_len=40)

    for pred, tgt in zip(pred_ids, tgt_ids):
        pred_tokens = [inv_vocab.get(tok.item(), "<unk>") for tok in pred if tok.item() != 0]
        tgt_tokens = [inv_vocab.get(tok.item(), "<unk>") for tok in tgt if tok.item() != 0]

        hyps.append(pred_tokens)
        refs.append([tgt_tokens])

        # Print sample
        print(f"🔸 Target:    {' '.join(tgt_tokens)}")
        print(f"🔹 Predicted: {' '.join(pred_tokens)}\n")

# -------------------------
# BLEU
# -------------------------
smoothie = SmoothingFunction().method4
bleu = corpus_bleu(refs, hyps, smoothing_function=smoothie) * 100
print(f"\n🎯 Corpus BLEU: {bleu:.2f}")
