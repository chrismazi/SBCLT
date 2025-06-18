import matplotlib.pyplot as plt

epochs = [1, 2, 3, 4, 5]
train_loss = [2.19, 0.16, 0.0041, 0.0011, 0.0006]
val_loss = [2.34, 0.40, 0.06, 0.02, 0.01]

plt.plot(epochs, train_loss, label='Train Loss')
plt.plot(epochs, val_loss, label='Validation Loss')
plt.xlabel("Epoch")
plt.ylabel("Loss")
plt.title("Training vs Validation Loss")
plt.legend()
plt.savefig("loss_curve.png")
plt.show()
