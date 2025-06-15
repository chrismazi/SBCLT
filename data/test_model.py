import sentencepiece as spm

sp = spm.SentencePieceProcessor()
sp.load('data/Models/joint.model')

text = "Amakuru yawe? Mwari Muraho?"
pieces = sp.encode(text, out_type=str)
print(pieces)  # This will print the tokenized pieces of  text
