function aboutus(id) {
    const product = products.find(p => p.id === id);
    const modalContent = document.getElementById("modalContent");

    modalContent.innerHTML = `
        <div class="col-md-6">
            <img src="${product.image}" class="img-fluid rounded">
        </div>
        <div class="col-md-6">
            <h4>${product.name}</h4>
            <p><strong>Narxi:</strong> ${product.price.toLocaleString()} so'm</p>
            <p>💄 Bu mahsulot sizning kundalik bo‘yanishingizni mukammal qiladi. <br> 🌸 Teriga zarar qilmaydi, yengil va chidamli formulaga ega.</p>
            <button class="btn btn-add" onclick="addToCart(${product.id})" data-bs-dismiss="modal">Savatga qo‘shish</button>
        </div>
    `;

    const modal = new bootstrap.Modal(document.getElementById('productModal'));
    modal.show();
}
