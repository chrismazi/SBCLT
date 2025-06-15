import torch
import torch.nn as nn

from model.char_encoder import CharEncoder
from model.sparse_attention import SparseStatAttention

class TransformerBlock(nn.Module):
    def __init__(self, d_model, num_heads, top_k, pmi_matrix, alpha, ff_dim=2048, dropout=0.1):
        super().__init__()
        self.attn = SparseStatAttention(d_model, num_heads, top_k, pmi_matrix, alpha)
        self.norm1 = nn.LayerNorm(d_model)
        self.ff = nn.Sequential(
            nn.Linear(d_model, ff_dim),
            nn.ReLU(),
            nn.Linear(ff_dim, d_model),
        )
        self.norm2 = nn.LayerNorm(d_model)
        self.dropout = nn.Dropout(dropout)

    def forward(self, x, token_ids=None, memory=None):
        if memory is not None:
            # Cross-attention (Q from decoder, K/V from encoder)
            attn_out = self.attn(x, token_ids, kv_input=memory)
        else:
            # Self-attention
            attn_out = self.attn(x, token_ids)
        x = self.norm1(x + self.dropout(attn_out))
        ff_out = self.ff(x)
        x = self.norm2(x + self.dropout(ff_out))
        return x

class SBCLTEncoderDecoder(nn.Module):
    def __init__(
        self,
        vocab_size,
        char_vocab_size,
        max_char_len,
        d_model=512,
        num_heads=8,
        num_layers=4,
        top_k=32,
        pmi_matrix=None,
        alpha=0.1,
        dropout=0.1
    ):
        super().__init__()
        self.embedding = nn.Embedding(vocab_size, d_model, padding_idx=0)

        self.char_encoder = CharEncoder(
            char_vocab_size=char_vocab_size,
            char_emb_dim=32,
            out_dim=d_model,
            max_char_len=max_char_len
        )

        self.encoder_layers = nn.ModuleList([
            TransformerBlock(d_model, num_heads, top_k, pmi_matrix, alpha, dropout=dropout)
            for _ in range(num_layers)
        ])

        self.decoder_layers = nn.ModuleList([
            TransformerBlock(d_model, num_heads, top_k, pmi_matrix, alpha, dropout=dropout)
            for _ in range(num_layers)
        ])

        self.norm = nn.LayerNorm(d_model)
        self.output_layer = nn.Linear(d_model, vocab_size)

    def forward(self, src_ids, src_chars, tgt_ids, tgt_chars):
        # Encode source
        src_emb = self.embedding(src_ids)
        src_repr = self.char_encoder(src_emb, src_chars)
        for layer in self.encoder_layers:
            src_repr = layer(src_repr, src_ids)

        # Decode target
        tgt_emb = self.embedding(tgt_ids)
        tgt_repr = self.char_encoder(tgt_emb, tgt_chars)
        for layer in self.decoder_layers:
            tgt_repr = layer(tgt_repr, tgt_ids, memory=src_repr)

        out = self.norm(tgt_repr)
        logits = self.output_layer(out)  # (B, T, V)
        return logits
