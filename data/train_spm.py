import sentencepiece as spm

spm.SentencePieceTrainer.Train(
    input='data/joint.txt',
    model_prefix='data/joint',
    vocab_size=16000,
    model_type='bpe',
    character_coverage=1.0
)
